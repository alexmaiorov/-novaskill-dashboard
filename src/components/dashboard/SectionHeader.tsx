export default function SectionHeader({
  icon: Icon,
  eyebrow,
  title,
  description,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <div>
      <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-blue-600">
        <Icon size={17} />
        {eyebrow}
      </div>

      <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
        {title}
      </h2>

      <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
        {description}
      </p>
    </div>
  )
}