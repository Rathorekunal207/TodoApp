const STORAGE_KEY = 'notes_app_data'

export const getNotes = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch (error) {
    console.error('Error loading notes from localStorage:', error)
    return []
  }
}

export const saveNotes = (notes) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
  } catch (error) {
    console.error('Error saving notes to localStorage:', error)
  }
}

export const getCategories = () => {
  const notes = getNotes()
  const categories = new Set(notes.map(note => note.category))
  return Array.from(categories)
}

