import React from 'react'
import { useStore } from '../store'

function PageTabs() {
  const pages = useStore(s => s.pages)
  const currentPageId = useStore(s => s.currentPageId)
  const setCurrentPage = useStore(s => s.setCurrentPage)
  const addPage = useStore(s => s.addPage)
  const renamePage = useStore(s => s.renamePage)
  const deletePage = useStore(s => s.deletePage)

  const handleAddPage = () => {
    const name = prompt('Page name:')
    if (name?.trim()) {
      addPage(name.trim())
    }
  }

  const handleDoubleClick = (pageId, currentName) => {
    const name = prompt('Rename page:', currentName)
    if (name?.trim()) {
      renamePage(pageId, name.trim())
    }
  }

  const handleDelete = (e, pageId) => {
    e.stopPropagation()
    if (pages.length > 1 && confirm('Delete this page?')) {
      deletePage(pageId)
    }
  }

  return (
    <div className="h-10 bg-slate-800 border-b border-slate-700 flex items-center px-2 gap-1">
      {pages.map(page => (
        <div
          key={page.id}
          onClick={() => setCurrentPage(page.id)}
          onDoubleClick={() => handleDoubleClick(page.id, page.name)}
          className={`group flex items-center gap-2 px-3 py-1.5 rounded-t-lg cursor-pointer text-sm ${
            currentPageId === page.id
              ? 'bg-slate-950 text-white'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700'
          }`}
        >
          <span>{page.name}</span>
          {page.isDefault && (
            <span className="text-xs text-slate-500">(default)</span>
          )}
          {pages.length > 1 && (
            <button
              onClick={(e) => handleDelete(e, page.id)}
              className="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-red-400 ml-1"
            >
              ×
            </button>
          )}
        </div>
      ))}
      <button
        onClick={handleAddPage}
        className="flex items-center justify-center w-8 h-8 text-slate-400 hover:text-white hover:bg-slate-700 rounded"
      >
        +
      </button>
    </div>
  )
}

export default PageTabs
