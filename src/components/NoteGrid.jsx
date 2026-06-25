import NoteCard from './NoteCard'

export default function NoteGrid({ notes }) {
  if (notes.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-line py-16 text-center text-ink-soft">
        No notes match your search.
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} />
      ))}
    </div>
  )
}
