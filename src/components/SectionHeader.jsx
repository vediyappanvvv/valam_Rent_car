export default function SectionHeader({ title, actionLabel, actionHref = "#" }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        {title}
      </h2>
      {actionLabel && (
        <a
          href={actionHref}
          className="text-sm font-semibold text-brand hover:text-brand-dark"
        >
          {actionLabel}
        </a>
      )}
    </div>
  );
}
