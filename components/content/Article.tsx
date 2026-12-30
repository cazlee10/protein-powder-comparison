export function Article({
  kicker,
  title,
  children,
}: {
  kicker?: string
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <article className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10">
          {kicker ? (
            <p className="text-sm font-semibold uppercase tracking-wide text-indigo-700 mb-2">
              {kicker}
            </p>
          ) : null}
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-gray-900 mb-6">
            {title}
          </h1>
          <div className="prose prose-gray max-w-none">{children}</div>
        </article>
      </div>
    </div>
  )
}
