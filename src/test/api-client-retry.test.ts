import { afterEach, describe, expect, it, vi } from "vitest";
import { createApiClient } from "@/shared/api-client";

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("public API throttling", () => {
  it("retries a throttled GET once", async () => {
    vi.useFakeTimers();
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(Response.json({ error: { code: "THROTTLED" } }, { status: 429 }))
      .mockResolvedValueOnce(Response.json({ slugs: [], locality_paths: [] }));
    vi.stubGlobal("fetch", fetchMock);

    const result = createApiClient("https://api.example.test").landingPages();
    await vi.advanceTimersByTimeAsync(2000);
    await expect(result).resolves.toEqual({ slugs: [], locality_paths: [] });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
