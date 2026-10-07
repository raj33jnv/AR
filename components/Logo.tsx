import Image from "next/image";
import { SITE } from "@/lib/constants";

type LogoProps = {
  /** Force the white-knockout mark & white wordmark (for navy/dark surfaces). */
  onDark?: boolean;
  /** Mark height in pixels. */
  size?: number;
  withWordmark?: boolean;
  className?: string;
};

/**
 * AshvaGrow lockup: horse mark + wordmark.
 * When `onDark` is false the mark/wordmark follow the active theme
 * (navy mark in light mode, white-knockout mark in dark mode).
 */
export default function Logo({
  onDark = false,
  size = 40,
  withWordmark = true,
  className = "",
}: LogoProps) {
  const width = Math.round((size * 965) / 908);

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      {onDark ? (
        <Image
          src="/brand/logo-mark-dark.png"
          alt={`${SITE.name} logo`}
          width={width}
          height={size}
          priority
          style={{ height: size, width: "auto" }}
        />
      ) : (
        <>
          <Image
            src="/brand/logo-mark.png"
            alt={`${SITE.name} logo`}
            width={width}
            height={size}
            priority
            className="dark:hidden"
            style={{ height: size, width: "auto" }}
          />
          <Image
            src="/brand/logo-mark-dark.png"
            alt=""
            aria-hidden
            width={width}
            height={size}
            priority
            className="hidden dark:block"
            style={{ height: size, width: "auto" }}
          />
        </>
      )}
      {withWordmark && (
        <span
          className={`font-display text-xl font-extrabold leading-none tracking-tight ${
            onDark ? "text-white" : "text-foreground"
          }`}
        >
          Ashva<span className="text-accent-light">Grow</span>
        </span>
      )}
    </span>
  );
}
