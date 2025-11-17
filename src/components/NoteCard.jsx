import { format } from 'date-fns'

const NoteCard = ({ note, onEdit, onDelete, allNotes }) => {
  const handleClick = () => {
    onEdit(note)
  }

  const handleDeleteClick = (e) => {
    e.stopPropagation()
    onDelete(note)
  }

  // Check for duplicate titles in the same category
  const duplicateCount = allNotes.filter(
    n => n.category === note.category && n.title === note.title
  ).length

  const hasDuplicate = duplicateCount > 1

  const categoryColors = {
    Work: 'bg-blue-100 text-blue-700',
    Personal: 'bg-purple-100 text-purple-700',
    Ideas: 'bg-yellow-100 text-yellow-700',
    Important: 'bg-red-100 text-red-700',
  }

  const categoryColor = categoryColors[note.category] || 'bg-gray-100 text-gray-700'

  return (
    <div
      className="note-card p-5 cursor-pointer group"
      onClick={handleClick}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-gray-800 mb-1 truncate group-hover:text-blue-600 transition-colors">
            {note.title}
          </h3>
          {hasDuplicate && (
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-orange-100 text-orange-800 mb-2">
              Duplicate Title
            </span>
          )}
        </div>
        <button
          onClick={handleDeleteClick}
          className="ml-2 p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
          title="Delete note"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      </div>

      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
        {note.description}
      </p>

      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${categoryColor}`}>
          {note.category}
        </span>
        <span className="text-xs text-gray-400">
          {format(new Date(note.createdAt), 'MMM d, yyyy')}
        </span>
      </div>
    </div>
  )
}

export default NoteCard

