import Link from "next/link";

type ContentGridItem = {
  slug: string;
  title: string;
  description: string;
  keyword: string;
};

type ContentGridProps = {
  items: ContentGridItem[];
  basePath: string;
};

export function ContentGrid({ items, basePath }: ContentGridProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <Link
          key={`${basePath}-${item.slug}`}
          href={`${basePath}/${item.slug}`}
          className="rounded-xl border border-slate-200 bg-white p-5 hover:border-sky-300"
        >
          <h2 className="text-lg font-semibold text-slate-900">{item.title}</h2>
          <p className="mt-2 text-sm text-slate-600">{item.description}</p>
          <p className="mt-3 text-xs font-medium uppercase tracking-wide text-sky-700">
            Keyword: {item.keyword}
          </p>
        </Link>
      ))}
    </div>
  );
}

