import Link from "next/link";

export const HomeCatalogLink = () => {
  return (
    <div className="mb-8 flex items-center">
      <Link
        href="/catalog"
        className="group inline-flex items-center gap-2 text-2xl font-semibold tracking-tight text-zinc-900 transition hover:text-zinc-700"
      >
        Alojamientos populares en Buenos Aires
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-100 text-zinc-700 transition group-hover:bg-zinc-200">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M5 12h14" strokeLinecap="round" />
            <path d="m13 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </Link>
    </div>
  );
};
