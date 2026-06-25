import { categoryStyles } from '../data/notes'

export default function CategoryBadge({ category }) {
  const style = categoryStyles[category] ?? categoryStyles.Personal

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${style.bg} ${style.text}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
      {category}
    </span>
  )
}
