import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-14 border-t border-slate-200 bg-white">
      <div className="mx-auto w-full max-w-6xl px-4 py-8 text-sm text-slate-600">
        <p className="mb-3 font-medium text-slate-800">
          Affiliate disclosure: sommige links zijn affiliate links.
        </p>
        <p className="mb-4">
          Als je via deze links koopt, kan Hazier een commissie ontvangen zonder
          meerkost voor jou.
        </p>
        <div className="flex flex-wrap gap-4 text-slate-700">
          <Link
            href="/capaciteit-calculator"
            className="hover:underline"
          >
            Capaciteit calculator
          </Link>
          <Link href="/privacy" className="hover:underline">
            Privacy
          </Link>
          <Link href="/cookies" className="hover:underline">
            Cookies
          </Link>
          <Link href="/disclaimer" className="hover:underline">
            Disclaimer
          </Link>
          <Link href="/over-ons" className="hover:underline">
            Over ons
          </Link>
          <Link href="/contact" className="hover:underline">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}

