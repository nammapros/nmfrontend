"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { trackMetaEvent } from "@/lib/meta-pixel";

export function MetaPageView() {
  const pathname = usePathname();
  const previousPath = useRef(pathname);

  useEffect(() => {
    // The base Pixel script sends the first PageView. Report client-side navigation here.
    if (previousPath.current !== pathname) {
      previousPath.current = pathname;
      trackMetaEvent("PageView");
    }
  }, [pathname]);

  return null;
}
