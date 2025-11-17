import { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import NotesGrid from './components/NotesGrid'
import NoteModal from './components/NoteModal'
import DeleteConfirmModal from './components/DeleteConfirmModal'
import { getNotes, saveNotes } from './utils/storage'

const CATEGORIES = ['All Notes', 'Work', 'Personal', 'Ideas', 'Important']

function App() {
  const [notes, setNotes] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('All Notes')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingNote, setEditingNote] = useState(null)
  const [deleteNote, setDeleteNote] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    // Load initial notes from JSON file
    fetch('/notes.json')
      .then(res => res.json())
      .then(data => {
        const savedNotes = getNotes()
        if (savedNotes.length === 0) {
          // First time: use JSON data
          saveNotes(data)
          setNotes(data)
        } else {
          // Use saved notes from localStorage
          setNotes(savedNotes)
        }
      })
      .catch(err => {
        console.error('Error loading notes:', err)
        const savedNotes = getNotes()
        setNotes(savedNotes)
      })
  }, [])

  const filteredNotes = notes.filter(note => {
    const matchesCategory = selectedCategory === 'All Notes' || note.category === selectedCategory
    const matchesSearch = note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          note.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const handleCreateNote = () => {
    setEditingNote(null)
    setIsModalOpen(true)
  }

  const handleEditNote = (note) => {
    setEditingNote(note)
    setIsModalOpen(true)
  }

  const handleSaveNote = (noteData) => {
    let updatedNotes
    if (editingNote) {
      // Update existing note
      updatedNotes = notes.map(note =>
        note.id === editingNote.id
          ? { ...noteData, id: editingNote.id, createdAt: editingNote.createdAt }
          : note
      )
    } else {
      // Create new note
      const newNote = {
        ...noteData,
        id: Date.now(),
        createdAt: new Date().toISOString()
      }
      updatedNotes = [...notes, newNote]
    }
    setNotes(updatedNotes)
    saveNotes(updatedNotes)
    setIsModalOpen(false)
    setEditingNote(null)
  }

  const handleDeleteNote = (note) => {
    setDeleteNote(note)
  }

  const confirmDelete = () => {
    const updatedNotes = notes.filter(note => note.id !== deleteNote.id)
    setNotes(updatedNotes)
    saveNotes(updatedNotes)
    setDeleteNote(null)
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-xl font-bold">N</span>
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Notes App
              </h1>
            </div>
            <button
              onClick={handleCreateNote}
              className="px-6 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-200 transform hover:scale-105"
            >
              + New Note
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <Sidebar
            categories={CATEGORIES}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />

          {/* Main Content */}
          <div className="flex-1">
            <NotesGrid
              notes={filteredNotes}
              allNotes={notes}
              onEdit={handleEditNote}
              onDelete={handleDeleteNote}
              selectedCategory={selectedCategory}
            />
          </div>
        </div>
      </div>

      {/* Modals */}
      {isModalOpen && (
        <NoteModal
          note={editingNote}
          categories={CATEGORIES.filter(cat => cat !== 'All Notes')}
          onSave={handleSaveNote}
          onClose={() => {
            setIsModalOpen(false)
            setEditingNote(null)
          }}
        />
      )}

      {deleteNote && (
        <DeleteConfirmModal
          note={deleteNote}
          onConfirm={confirmDelete}
          onCancel={() => setDeleteNote(null)}
        />
      )}
    </div>
  )
}

export default App

