const Sidebar = ({ categories, selectedCategory, onSelectCategory, searchQuery, onSearchChange }) => {
  return (
    <aside className="w-full lg:w-64 space-y-4">
      {/* Search Bar */}
      <div className="bg-white rounded-xl shadow-md p-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Search notes..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <svg
            className="absolute left-3 top-2.5 h-5 w-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>

      {/* Categories */}
      <div className="bg-white rounded-xl shadow-md p-4">
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3 px-2">
          Categories
        </h2>
        <nav className="space-y-1">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onSelectCategory(category)}
              className={`category-btn ${
                selectedCategory === category
                  ? 'category-btn-active'
                  : 'category-btn-inactive'
              }`}
            >
              <div className="flex items-center justify-between">
                <span>{category}</span>
                {selectedCategory === category && (
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </div>
            </button>
          ))}
        </nav>
      </div>
    </aside>
  )
}

export default Sidebar

