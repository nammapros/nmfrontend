import Image from "next/image";
import Link from "next/link";

export function Brand({
  compact = false,
  variant = "light",
}: {
  compact?: boolean;
  variant?: "light" | "dark";
}) {
  const src =
    variant === "dark"
      ? "/images/brand/nammapros-logo-white.svg"
      : "/images/brand/nammapros-logo.svg";

  return (
    <Link
      href="/"
      className="brand inline-flex shrink-0 items-center"
      aria-label="nammapros home"
    >
      <Image
        src={src}
        alt="nammapros."
        width={compact ? 154 : 184}
        height={compact ? 32 : 38}
        priority={variant === "light"}
        unoptimized
        className={`${compact ? "h-7 sm:h-8" : "h-8 sm:h-9"} w-auto object-contain`}
      />
    </Link>
  );
}
