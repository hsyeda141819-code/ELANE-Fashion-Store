import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
      <p className="text-[11px] uppercase tracking-[0.24em] text-taupe">404</p>
      <h1 className="mt-2 font-serif text-4xl text-charcoal sm:text-5xl">
        Page Not Found
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-taupe">
        The silhouette or editorial page you are looking for has moved or is no longer available.
      </p>
      <div className="mt-8 flex gap-4">
        <Link
          href="/shop"
          className="bg-charcoal px-7 py-3.5 text-[11px] uppercase tracking-[0.2em] text-ivory hover:bg-charcoal-soft"
        >
          Shop Collection
        </Link>
        <Link
          href="/"
          className="border border-charcoal px-7 py-3.5 text-[11px] uppercase tracking-[0.2em] text-charcoal hover:bg-ivory"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
