"""Audit public sitemap URLs without changing the site or Search Console data."""

from __future__ import annotations

import argparse
import csv
import json
import sys
import threading
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import date
from pathlib import Path
from urllib.parse import urlparse
from xml.etree import ElementTree

import requests
from bs4 import BeautifulSoup


SITEMAP_NS = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
FIELDS = (
    "url", "status", "final_url", "canonical", "robots", "x_robots_tag",
    "title", "description", "h1", "h1_count", "schema_types", "internal_links",
    "error",
)
_thread = threading.local()


def session() -> requests.Session:
    if not hasattr(_thread, "session"):
        _thread.session = requests.Session()
    return _thread.session


def audit(url: str) -> dict[str, str | int]:
    row: dict[str, str | int] = {key: "" for key in FIELDS}
    row["url"] = url
    try:
        response = session().get(url, timeout=30, headers={"User-Agent": "NammaProsSEOAudit/1.0"})
        row["status"] = response.status_code
        row["final_url"] = response.url
        row["x_robots_tag"] = response.headers.get("x-robots-tag", "")
        if "text/html" not in response.headers.get("content-type", ""):
            return row
        soup = BeautifulSoup(response.text, "html.parser")
        canonical = soup.find("link", rel="canonical")
        robots = soup.find("meta", attrs={"name": "robots"})
        description = soup.find("meta", attrs={"name": "description"})
        headings = soup.find_all("h1")
        row["canonical"] = canonical.get("href", "") if canonical else ""
        row["robots"] = robots.get("content", "") if robots else ""
        row["title"] = soup.title.get_text(" ", strip=True) if soup.title else ""
        row["description"] = description.get("content", "") if description else ""
        row["h1"] = headings[0].get_text(" ", strip=True) if headings else ""
        row["h1_count"] = len(headings)
        schema_types = set()
        for tag in soup.find_all("script", type="application/ld+json"):
            try:
                data = json.loads(tag.string or tag.get_text())
            except (ValueError, TypeError):
                continue
            for obj in data if isinstance(data, list) else [data]:
                if isinstance(obj, dict) and obj.get("@type"):
                    schema_types.add(str(obj["@type"]))
        row["schema_types"] = "|".join(sorted(schema_types))
        row["internal_links"] = sum(
            1 for tag in soup.find_all("a", href=True)
            if urlparse(tag["href"]).netloc in ("", "nammapros.com", "www.nammapros.com")
        )
    except requests.RequestException as exc:
        row["error"] = f"{type(exc).__name__}: {exc}"
    return row


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--sitemap", default="https://nammapros.com/sitemap.xml")
    parser.add_argument("--output", type=Path, default=Path(f"seo-audit-{date.today()}.csv"))
    parser.add_argument("--workers", type=int, default=2)
    args = parser.parse_args()
    response = requests.get(args.sitemap, timeout=30)
    response.raise_for_status()
    root = ElementTree.fromstring(response.content)
    urls = [element.findtext(SITEMAP_NS + "loc") for element in root.findall(SITEMAP_NS + "url")]
    urls = [url for url in urls if url]
    args.output.parent.mkdir(parents=True, exist_ok=True)
    completed: set[str] = set()
    if args.output.exists():
        with args.output.open(encoding="utf-8", newline="") as existing:
            completed = {row["url"] for row in csv.DictReader(existing) if row.get("url")}
    remaining = [url for url in urls if url not in completed]
    with args.output.open("a" if completed else "w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=FIELDS)
        if not completed:
            writer.writeheader()
        with ThreadPoolExecutor(max_workers=args.workers) as executor:
            futures = [executor.submit(audit, url) for url in remaining]
            for number, future in enumerate(as_completed(futures), 1):
                writer.writerow(future.result())
                if number % 200 == 0 or number == len(remaining):
                    handle.flush()
                    print(f"Audited {len(completed) + number}/{len(urls)}", file=sys.stderr, flush=True)


if __name__ == "__main__":
    main()
