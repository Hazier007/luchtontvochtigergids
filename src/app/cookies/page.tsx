import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookiebeleid",
  description: "Cookiebeleid van Luchtontvochtiger Gids Belgie.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8">
      <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
        Cookiebeleid
      </h1>
      <div className="mt-4 space-y-4 text-slate-700">
        <p>
          Deze website gebruikt functionele cookies en kan in de toekomst
          analytische en advertentiecookies gebruiken voor siteverbetering en
          advertentiebeheer.
        </p>
        <p>
          Zodra een cookiebanner actief is, kun je je voorkeuren aanpassen en
          cookies weigeren die niet strikt noodzakelijk zijn.
        </p>
      </div>
    </div>
  );
}

