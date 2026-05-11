import clsx from "clsx";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left"
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={clsx("max-w-3xl", align === "center" && "mx-auto text-center")}>
      {eyebrow ? (
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-champagne">{eyebrow}</p>
      ) : null}
      <h2 className="font-serif-display text-4xl font-semibold tracking-normal text-white text-balance md:text-5xl">
        {title}
      </h2>
      {description ? <p className="mt-5 text-base leading-8 text-white/66">{description}</p> : null}
    </div>
  );
}
