import { useState, useEffect } from 'react'
import { Moon, Sun } from 'lucide-react'
import Sidebar from './components/Sidebar'
import WizardForm from './components/WizardForm'
import PromptTemplates from './components/PromptTemplates'
import ExportPrompt from './components/ExportPrompt'
import './App.css'

interface PromptData {
  id: string
  title: string
  appType: string
  format: string
  colors: string
  uiFeatures: string[]
  uiComponents: string[]
  componentDescriptions: Record<string, string>
  software: string[]
  customFeatures: string
  customComponents: string
  customSoftware: string
  timestamp: number
  generatedPrompt: string
}

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme')
    return saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  const [prompts, setPrompts] = useState<PromptData[]>([])
  const [selectedPrompt, setSelectedPrompt] = useState<PromptData | null>(null)
  const [formData, setFormData] = useState({
    title: '',
    appType: '',
    format: '',
    colors: '',
    uiFeatures: [] as string[],
    uiComponents: [] as string[],
    componentDescriptions: {} as Record<string, string>,
    software: [] as string[],
    customFeatures: '',
    customComponents: '',
    customSoftware: '',
  })

  // Load prompts from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('prompts')
    if (saved) {
      try {
        setPrompts(JSON.parse(saved))
      } catch (e) {
        console.error('Failed to load prompts:', e)
      }
    }
  }, [])

  // Save theme preference
  useEffect(() => {
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light')
    document.documentElement.classList.toggle('dark', isDarkMode)
  }, [isDarkMode])

  // Auto-save form data to localStorage (draft)
  useEffect(() => {
    const autoSaveTimer = setTimeout(() => {
      if (formData.title.trim()) {
        localStorage.setItem('promptDraft', JSON.stringify(formData))
      }
    }, 1000) // Auto-save after 1 second of inactivity

    return () => clearTimeout(autoSaveTimer)
  }, [formData])

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0
      const isCtrlOrCmd = isMac ? e.metaKey : e.ctrlKey

      // Cmd/Ctrl+S: Save prompt
      if (isCtrlOrCmd && e.key === 's') {
        e.preventDefault()
        savePrompt()
      }

      // Cmd/Ctrl+K: Focus search in sidebar
      if (isCtrlOrCmd && e.key === 'k') {
        e.preventDefault()
        const searchInput = document.querySelector('.sidebar-search') as HTMLInputElement
        if (searchInput) {
          searchInput.focus()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [formData])

  const generatePrompt = (): string => {
    const featuresList = [...formData.uiFeatures, formData.customFeatures].filter(Boolean).join(', ')
    const componentsList = [...formData.uiComponents, formData.customComponents].filter(Boolean).join(', ')
    const softwareList = [...formData.software, formData.customSoftware].filter(Boolean).join(', ')
    
    const componentDetails = Object.entries(formData.componentDescriptions)
      .filter(([_, desc]) => desc.trim())
      .map(([comp, desc]) => `- ${comp}: ${desc}`)
      .join('\n')

    return `
Create a ${formData.appType || 'web application'} for: ${formData.title || 'Untitled Project'}

Format: ${formData.format || 'Not specified'}
Color Scheme: ${formData.colors || 'Default'}

Required UI Features:
${featuresList ? `- ${featuresList}` : '- Standard features'}

UI Components Needed:
${componentsList ? `- ${componentsList}` : '- Standard components'}

${componentDetails ? `Component Details:\n${componentDetails}\n` : ''}
Technology Stack:
${softwareList ? `- ${softwareList}` : '- Your choice'}

Best Practices to Follow:
- Clean, maintainable code structure
- Proper error handling and validation
- Responsive design for all screen sizes
- Accessibility compliance (WCAG 2.1)
- Performance optimization
- Security best practices
- Clear documentation and comments

Please provide a high-quality, production-ready implementation.
    `.trim()
  }

  const handleDescriptionChange = (component: string, description: string) => {
    setFormData({
      ...formData,
      componentDescriptions: {
        ...formData.componentDescriptions,
        [component]: description,
      },
    })
  }

  const selectTemplate = (template: any) => {
    setFormData({
      title: `${template.name} - `,
      appType: template.appType,
      format: template.format,
      colors: template.colors,
      uiFeatures: template.uiFeatures,
      uiComponents: template.uiComponents,
      componentDescriptions: {},
      software: template.software,
      customFeatures: '',
      customComponents: '',
      customSoftware: '',
    })
  }

  const savePrompt = () => {
    if (!formData.title.trim()) {
      alert('Please enter a prompt title')
      return
    }

    const generatedPrompt = generatePrompt()

    const newPrompt: PromptData = {
      id: Date.now().toString(),
      ...formData,
      generatedPrompt,
      timestamp: Date.now(),
    }

    const updated = [...prompts, newPrompt]
    setPrompts(updated)
    localStorage.setItem('prompts', JSON.stringify(updated))
    
    // Clear draft after saving
    localStorage.removeItem('promptDraft')
    
    alert('Prompt saved successfully!')
  }

  const copyPrompt = () => {
    const prompt = generatePrompt()
    navigator.clipboard.writeText(prompt)
    alert('Prompt copied to clipboard!')
  }

  const deletePrompt = (id: string) => {
    if (confirm('Are you sure you want to delete this prompt?')) {
      const updated = prompts.filter(p => p.id !== id)
      setPrompts(updated)
      localStorage.setItem('prompts', JSON.stringify(updated))
    }
  }

  const loadPrompt = (prompt: PromptData) => {
    setFormData({
      title: prompt.title,
      appType: prompt.appType,
      format: prompt.format,
      colors: prompt.colors,
      uiFeatures: prompt.uiFeatures,
      uiComponents: prompt.uiComponents,
      componentDescriptions: prompt.componentDescriptions,
      software: prompt.software,
      customFeatures: prompt.customFeatures,
      customComponents: prompt.customComponents,
      customSoftware: prompt.customSoftware,
    })
    setSelectedPrompt(prompt)
  }

  const newPrompt = () => {
    setFormData({
      title: '',
      appType: '',
      format: '',
      colors: '',
      uiFeatures: [],
      uiComponents: [],
      componentDescriptions: {},
      software: [],
      customFeatures: '',
      customComponents: '',
      customSoftware: '',
    })
    setSelectedPrompt(null)
    localStorage.removeItem('promptDraft')
  }

  const restoreDraft = () => {
    const draft = localStorage.getItem('promptDraft')
    if (draft) {
      try {
        setFormData(JSON.parse(draft))
        alert('Draft restored!')
      } catch (e) {
        console.error('Failed to restore draft:', e)
      }
    }
  }

  return (
    <div className={`app ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="app-container">
        {/* Sidebar */}
        <Sidebar
          prompts={prompts}
          onLoadPrompt={loadPrompt}
          onDeletePrompt={deletePrompt}
          onNewPrompt={newPrompt}
          hasDraft={!!localStorage.getItem('promptDraft')}
          onRestoreDraft={restoreDraft}
        />

        {/* Main Content */}
        <div className="main-content">
          {/* Header */}
          <header className="app-header">
            <div className="header-left">
              <h1>Prompt Wizard</h1>
              <p>Create perfect AI prompts with guided questions</p>
            </div>
            <button
              className="theme-toggle"
              onClick={() => setIsDarkMode(!isDarkMode)}
              title={isDarkMode ? 'Light mode' : 'Dark mode'}
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </header>

          {/* Templates Section */}
          <PromptTemplates onSelectTemplate={selectTemplate} />

          {/* Wizard Form */}
          <div className="wizard-container">
            <WizardForm
              formData={formData}
              setFormData={setFormData}
              generatePrompt={generatePrompt}
              onSave={savePrompt}
              onCopy={copyPrompt}
              onClear={newPrompt}
            />
            
            {/* Export Section */}
            <ExportPrompt promptText={generatePrompt()} promptTitle={formData.title} />
          </div>
        </div>
      </div>
    </div>
  )
}
