import { Download } from 'lucide-react'

interface ExportPromptProps {
  promptText: string
  promptTitle: string
}

export default function ExportPrompt({ promptText, promptTitle }: ExportPromptProps) {
  const downloadFile = (format: 'txt' | 'md' | 'json') => {
    let content = promptText
    let filename = `${promptTitle || 'prompt'}`
    let mimeType = 'text/plain'

    if (format === 'md') {
      content = `# ${promptTitle || 'Prompt'}\n\n${promptText}`
      filename += '.md'
      mimeType = 'text/markdown'
    } else if (format === 'json') {
      content = JSON.stringify(
        {
          title: promptTitle,
          prompt: promptText,
          exportedAt: new Date().toISOString(),
        },
        null,
        2
      )
      filename += '.json'
      mimeType = 'application/json'
    } else {
      filename += '.txt'
    }

    const blob = new Blob([content], { type: mimeType })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  if (!promptText) {
    return null
  }

  return (
    <div className="export-container">
      <div className="export-header">
        <Download size={16} />
        <span>Export Prompt</span>
      </div>
      <div className="export-buttons">
        <button
          className="export-btn export-txt"
          onClick={() => downloadFile('txt')}
          title="Download as plain text"
        >
          .TXT
        </button>
        <button
          className="export-btn export-md"
          onClick={() => downloadFile('md')}
          title="Download as Markdown"
        >
          .MD
        </button>
        <button
          className="export-btn export-json"
          onClick={() => downloadFile('json')}
          title="Download as JSON"
        >
          .JSON
        </button>
      </div>
    </div>
  )
}
