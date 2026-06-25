import CategoryBadge from './CategoryBadge'

export default function NoteCard({ note }) {
  return (
    <article className="flex h-full flex-col gap-3 rounded-2xl border border-line bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <CategoryBadge category={note.category} />
        <span className="shrink-0 text-xs text-ink-soft">{note.date}</span>
      </div>
      <h3 className="font-display text-lg font-medium leading-snug text-ink">
        {note.title}
      </h3>
      <p className="text-sm leading-relaxed text-ink-soft">{note.body}</p>
    </article>
  )
}
