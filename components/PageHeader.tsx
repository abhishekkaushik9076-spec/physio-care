interface PageHeaderProps {
  badge: string;
  title: string;
  subtitle: string;
}

export default function PageHeader({
  badge,
  title,
  subtitle,
}: PageHeaderProps) {
  return (
    <section className="bg-gradient-to-b from-teal-50 to-white border-b border-slate-200 py-14 sm:py-16 px-4 sm:px-6 lg:px-8 text-center">
      <div className="max-w-3xl mx-auto">
        <span className="inline-block bg-teal-100 text-teal-800 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
          {badge}
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900">
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
