import { useMemo, useState } from 'react'
import NoteGrid from './components/NoteGrid'
import NewNoteButton from './components/NewNoteButton'
import SearchBar from './components/SearchBar'
import { notes as sampleNotes } from './data/notes'

function App() {
  const [query, setQuery] = useState('')

  const filteredNotes = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return sampleNotes
    return sampleNotes.filter(
      (note) =>
        note.title.toLowerCase().includes(q) ||
        note.body.toLowerCase().includes(q) ||
        note.category.toLowerCase().includes(q)
    )
  }, [query])

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <header className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-ink-soft">
              {sampleNotes.length} notes
            </p>
            <h1 className="font-display text-3xl font-medium tracking-tight text-ink">
              Notes
            </h1>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <SearchBar value={query} onChange={setQuery} />
            <NewNoteButton onClick={() => alert('Hook this up to your note form!')} />
          </div>
        </header>

        <NoteGrid notes={filteredNotes} />
      </div>
    </div>
  )
}

export default App
