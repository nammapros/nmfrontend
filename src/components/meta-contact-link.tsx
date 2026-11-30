"use client";

import type { ComponentProps } from "react";
import { trackMetaEvent } from "@/lib/meta-pixel";

export function MetaContactLink({ method, ...props }: ComponentProps<"a"> & { method: "whatsapp" | "phone" | "email" }) {
  return <a {...props} onClick={(event) => {
    trackMetaEvent("Contact", { contact_method: method });
    props.onClick?.(event);
  }} />;
}
