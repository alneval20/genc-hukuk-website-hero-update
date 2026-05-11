import Link from "next/link";
import { ArrowRight } from "lucide-react";
import clsx from "clsx";

export function ButtonLink({
  href,
  children,
  variant = "primary"
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "secondaryDark";
}) {
  return (
    <Link
      href={href}
      className={clsx(
        "inline-flex min-h-12 items-center justify-center gap-2 px-6 text-sm font-semibold transition",
        variant === "primary"
          ? "bg-champagne text-black hover:bg-white"
          : variant === "secondaryDark"
            ? "border border-champagne/45 text-white hover:border-champagne hover:bg-champagne hover:text-black"
            : "border border-gold/45 text-ink hover:border-ink hover:bg-ink hover:text-white"
      )}
    >
      {children}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}
