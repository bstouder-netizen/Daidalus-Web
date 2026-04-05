import { useState } from 'react'
import { Plus, Trash2, RotateCcw } from 'lucide-react'

interface PromptData {
  id: string
  title: string
  timestamp: number
}

interface SidebarProps {
  prompts: PromptData[]
  onLoadPrompt: (prompt: any) => void
  onDeletePrompt: (id: string) => void
  onNewPrompt: () => void
  hasDraft: boolean
  onRestoreDraft: () => void
}

export default function Sidebar({
  prompts,
  onLoadPrompt,
  onDeletePrompt,
  onNewPrompt,
  hasDraft,
  onRestoreDraft,
}: SidebarProps) {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredPrompts = prompts.filter(p =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  // Sort prompts by newest first
  const sortedPrompts = [...filteredPrompts].sort((a, b) => b.timestamp - a.timestamp)

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <button onClick={onNewPrompt}>
          <Plus size={18} />
          New Prompt
        </button>
      </div>

      {/* Draft Restoration */}
      {hasDraft && (
        <div className="sidebar-draft">
          <button className="draft-restore-btn" onClick={onRestoreDraft}>
            <RotateCcw size={16} />
            Restore Draft
          </button>
        </div>
      )}

      <div className="sidebar-search">
        <input
          type="text"
          placeholder="Search prompts..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="sidebar-section-title">
        <span>Prompt History ({sortedPrompts.length})</span>
      </div>

      <div className="sidebar-list">
        {sortedPrompts.length > 0 ? (
          sortedPrompts.map(prompt => (
            <div
              key={prompt.id}
              className="prompt-item"
              onClick={() => onLoadPrompt(prompt)}
            >
              <div className="prompt-item-title">{prompt.title}</div>
              <div className="prompt-item-meta">
                <span>{formatDate(prompt.timestamp)}</span>
                <button
                  className="prompt-item-delete"
                  onClick={(e) => {
                    e.stopPropagation()
                    onDeletePrompt(prompt.id)
                  }}
                  title="Delete prompt"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div style={{ padding: '16px', textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '13px' }}>
            {prompts.length === 0 ? 'No saved prompts yet' : 'No matching prompts'}
          </div>
        )}
      </div>
    </div>
  )
}
