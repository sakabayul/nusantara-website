import Link from "next/link";

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className="size-4 transition-transform group-hover:translate-x-0.5"
    >
      <path d="M4 10h12m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SectionHeader({
  id,
  label,
  title,
  href,
  linkText,
}: {
  id?: string;
  label: string;
  title: string;
  href?: string;
  linkText?: string;
}) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
          {label}
        </p>
        <h2
          id={id}
          className="mt-2 text-2xl font-semibold tracking-tight text-stone-950 sm:text-3xl"
        >
          {title}
        </h2>
      </div>
      {href && linkText && (
        <Link
          href={href}
          className="group inline-flex items-center gap-1.5 text-sm font-medium text-amber-800 hover:text-amber-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/40"
        >
          {linkText}
          <ArrowIcon />
        </Link>
      )}
    </div>
  );
}
