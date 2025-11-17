# Notes App - Evernote-Style MVP

A modern, responsive notes management web application built with React and Tailwind CSS. Organize your thoughts, ideas, and tasks with a clean, intuitive interface.

![Notes App](https://img.shields.io/badge/React-18.2.0-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3.6-38bdf8) ![Vite](https://img.shields.io/badge/Vite-5.0.8-646cff)

## ✨ Features

- **📝 Create & Edit Notes**: Add notes with title, description, and category
- **🗂️ Category Management**: Organize notes into categories (Work, Personal, Ideas, Important)
- **🔍 Search Functionality**: Quickly find notes by searching through titles and descriptions
- **📱 Responsive Design**: Beautiful UI that works seamlessly on desktop, tablet, and mobile devices
- **💾 Local Storage Persistence**: All your notes are automatically saved in browser localStorage
- **⚠️ Duplicate Detection**: Visual indicators for notes with duplicate titles in the same category
- **🗑️ Safe Deletion**: Confirmation dialog before deleting notes
- **🎨 Modern UI**: Gradient designs, smooth animations, and intuitive interactions

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd notes-app-mvp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

## 📁 Project Structure

```
notes-app-mvp/
├── public/
│   └── notes.json          # Initial sample notes data
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx      # Category navigation and search
│   │   ├── NotesGrid.jsx    # Main notes display grid
│   │   ├── NoteCard.jsx    # Individual note card component
│   │   ├── NoteModal.jsx   # Create/Edit note modal
│   │   └── DeleteConfirmModal.jsx  # Delete confirmation dialog
│   ├── utils/
│   │   └── storage.js       # localStorage utilities
│   ├── App.jsx             # Main application component
│   ├── main.jsx            # React entry point
│   └── index.css           # Global styles and Tailwind imports
├── index.html              # HTML template
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS configuration
└── README.md               # This file
```

## 🛠️ Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build production-ready files to `dist/` folder
- `npm run preview` - Preview the production build locally

## 🎯 Key Components

### App.jsx
Main application component that manages:
- Notes state and localStorage synchronization
- Category filtering
- Search functionality
- Modal states (create/edit/delete)

### Sidebar.jsx
- Category navigation with active state indicators
- Search input with icon
- Responsive design that collapses on mobile

### NotesGrid.jsx
- Displays notes in a responsive grid layout
- Shows empty state when no notes are found
- Handles note count display

### NoteCard.jsx
- Individual note display with hover effects
- Shows duplicate title badges
- Category color coding
- Quick delete button on hover

### NoteModal.jsx
- Form for creating and editing notes
- Input validation
- Category selection dropdown

### DeleteConfirmModal.jsx
- Confirmation dialog before deletion
- Clear warning message

## 💾 Data Management

### Initial Data
The app loads initial notes from `/public/notes.json` on first visit. This file contains sample notes to demonstrate the app's functionality.

### Persistence
All changes (create, update, delete) are automatically saved to `localStorage` using the key `notes_app_data`. The app checks localStorage first, and only loads from JSON if no saved data exists.

### Data Structure
```json
{
  "id": 1,
  "title": "Note Title",
  "description": "Note description content",
  "category": "Work",
  "createdAt": "2025-01-12T09:00:00Z"
}
```

## 🎨 Design Features

- **Gradient Backgrounds**: Subtle gradient from slate to blue
- **Color-Coded Categories**: Each category has a distinct color scheme
- **Smooth Animations**: Hover effects, transitions, and transforms
- **Modern Shadows**: Layered shadows for depth
- **Responsive Grid**: Adapts from 1 column (mobile) to 3 columns (desktop)

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (1 column grid)
- **Tablet**: 768px - 1024px (2 column grid)
- **Desktop**: > 1024px (3 column grid)

## 🚀 Deployment

### GitHub Pages

1. **Update vite.config.js base path** (already configured as `/notes-app-mvp/`)

2. **Install gh-pages package**
   ```bash
   npm install --save-dev gh-pages
   ```

3. **Add deploy script to package.json**
   ```json
   "scripts": {
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages** in repository settings (use `gh-pages` branch)

### Vercel

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

   Or connect your GitHub repository directly on [vercel.com](https://vercel.com)

### Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Drag and drop** the `dist` folder to [netlify.com/drop](https://app.netlify.com/drop)

   Or connect your GitHub repository on [netlify.com](https://netlify.com)

## 🔧 Configuration

### Customizing Categories
Edit the `CATEGORIES` array in `src/App.jsx`:
```javascript
const CATEGORIES = ['All Notes', 'Work', 'Personal', 'Ideas', 'Important', 'Custom']
```

### Changing Colors
Modify `tailwind.config.js` to customize the color scheme:
```javascript
theme: {
  extend: {
    colors: {
      primary: { /* your colors */ }
    }
  }
}
```

## 🐛 Troubleshooting

### Notes not persisting
- Check browser localStorage is enabled
- Clear localStorage and reload: `localStorage.clear()` in browser console

### Build errors
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

### Styling issues
- Ensure Tailwind CSS is properly configured
- Check that `index.css` imports Tailwind directives

## 📝 License

This project is open source and available for educational purposes.

## 👨‍💻 Development

Built with:
- **React 18.2.0** - UI library
- **Vite 5.0.8** - Build tool and dev server
- **Tailwind CSS 3.3.6** - Utility-first CSS framework
- **date-fns 2.30.0** - Date formatting library

## 🎯 Future Enhancements

Potential features to add:
- Rich text editing
- Note tags
- Archive functionality
- Export/Import notes
- Dark mode
- Note pinning
- Collaboration features

---

**Happy Note-Taking! 📝✨**

