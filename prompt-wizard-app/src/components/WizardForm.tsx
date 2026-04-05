import { Copy, Save, RotateCcw } from 'lucide-react'
import ComponentCustomizer from './ComponentCustomizer'

const UI_FEATURES = [
  'Authentication',
  'Dark Mode',
  'Responsive Design',
  'Animations',
  'Accessibility',
  'Real-time Updates',
  'File Upload',
  'Search',
]

const UI_COMPONENTS = [
  'Button',
  'Input Field',
  'Dropdown',
  'Modal/Dialog',
  'Navbar',
  'Sidebar',
  'Card',
  'Form',
  'Table',
  'Pagination',
  'Tooltip',
  'Toast Notification',
  'Checkbox',
  'Radio Button',
  'Toggle Switch',
  'Date Picker',
  'Time Picker',
  'Slider',
  'Progress Bar',
  'Spinner/Loader',
]

const SOFTWARE_OPTIONS = [
  'React',
  'Vue',
  'Angular',
  'Python',
  'Node.js',
  'TypeScript',
  'Tailwind CSS',
  'Next.js',
]

interface FormData {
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
}

interface WizardFormProps {
  formData: FormData
  setFormData: (data: FormData) => void
  generatePrompt: () => string
  onSave: () => void
  onCopy: () => void
  onClear: () => void
}

export default function WizardForm({
  formData,
  setFormData,
  generatePrompt,
  onSave,
  onCopy,
  onClear,
}: WizardFormProps) {
  const toggleFeature = (feature: string) => {
    setFormData({
      ...formData,
      uiFeatures: formData.uiFeatures.includes(feature)
        ? formData.uiFeatures.filter(f => f !== feature)
        : [...formData.uiFeatures, feature],
    })
  }

  const toggleComponent = (component: string) => {
    setFormData({
      ...formData,
      uiComponents: formData.uiComponents.includes(component)
        ? formData.uiComponents.filter(c => c !== component)
        : [...formData.uiComponents, component],
    })
  }

  const toggleSoftware = (software: string) => {
    setFormData({
      ...formData,
      software: formData.software.includes(software)
        ? formData.software.filter(s => s !== software)
        : [...formData.software, software],
    })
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

  return (
    <div>
      {/* Section 1: Title */}
      <div className="form-section">
        <h2>Prompt Details</h2>
        <div className="form-grid full">
          <div className="form-group">
            <label>Prompt Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., E-commerce Dashboard"
            />
          </div>
        </div>
      </div>

      {/* Section 2: App Configuration */}
      <div className="form-section">
        <h2>App Configuration</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>App Type</label>
            <input
              type="text"
              value={formData.appType}
              onChange={(e) => setFormData({ ...formData, appType: e.target.value })}
              placeholder="e.g., Web App, Mobile App"
            />
          </div>
          <div className="form-group">
            <label>Format/Framework</label>
            <input
              type="text"
              value={formData.format}
              onChange={(e) => setFormData({ ...formData, format: e.target.value })}
              placeholder="e.g., React, Vue"
            />
          </div>
          <div className="form-group">
            <label>Color Scheme</label>
            <input
              type="text"
              value={formData.colors}
              onChange={(e) => setFormData({ ...formData, colors: e.target.value })}
              placeholder="e.g., Dark Mode, Light Blue"
            />
          </div>
        </div>
      </div>

      {/* Section 3: UI Features */}
      <div className="form-section">
        <h2>UI Features</h2>
        <div className="checkbox-grid">
          {UI_FEATURES.map(feature => (
            <label key={feature} className="checkbox-item">
              <input
                type="checkbox"
                checked={formData.uiFeatures.includes(feature)}
                onChange={() => toggleFeature(feature)}
              />
              <span>{feature}</span>
            </label>
          ))}
        </div>
        <div className="form-group">
          <label>Custom Feature</label>
          <input
            type="text"
            value={formData.customFeatures}
            onChange={(e) => setFormData({ ...formData, customFeatures: e.target.value })}
            placeholder="Add custom feature..."
          />
        </div>
      </div>

      {/* Section 4: UI Components */}
      <div className="form-section">
        <h2>UI Components</h2>
        <p className="section-description">Select the UI components you need in your design</p>
        <div className="checkbox-grid">
          {UI_COMPONENTS.map(component => (
            <label key={component} className="checkbox-item">
              <input
                type="checkbox"
                checked={formData.uiComponents.includes(component)}
                onChange={() => toggleComponent(component)}
              />
              <span>{component}</span>
            </label>
          ))}
        </div>
        <div className="form-group">
          <label>Custom Component</label>
          <input
            type="text"
            value={formData.customComponents}
            onChange={(e) => setFormData({ ...formData, customComponents: e.target.value })}
            placeholder="Add custom component..."
          />
        </div>
        
        {/* Component Details */}
        <ComponentCustomizer
          selectedComponents={formData.uiComponents}
          componentDescriptions={formData.componentDescriptions}
          onDescriptionChange={handleDescriptionChange}
        />
      </div>

      {/* Section 5: Technology Stack */}
      <div className="form-section">
        <h2>Technology Stack</h2>
        <div className="checkbox-grid">
          {SOFTWARE_OPTIONS.map(software => (
            <label key={software} className="checkbox-item">
              <input
                type="checkbox"
                checked={formData.software.includes(software)}
                onChange={() => toggleSoftware(software)}
              />
              <span>{software}</span>
            </label>
          ))}
        </div>
        <div className="form-group">
          <label>Custom Technology</label>
          <input
            type="text"
            value={formData.customSoftware}
            onChange={(e) => setFormData({ ...formData, customSoftware: e.target.value })}
            placeholder="Add custom technology..."
          />
        </div>
      </div>

      {/* Section 6: Generated Prompt Preview */}
      <div className="form-section">
        <h2>Generated Prompt</h2>
        <div className="prompt-preview">
          <pre>{generatePrompt()}</pre>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="form-actions">
        <button className="btn btn-primary" onClick={onSave}>
          <Save size={18} />
          Save Prompt
        </button>
        <button className="btn btn-secondary" onClick={onCopy}>
          <Copy size={18} />
          Copy Prompt
        </button>
        <button className="btn btn-tertiary" onClick={onClear}>
          <RotateCcw size={18} />
          Clear All
        </button>
      </div>
    </div>
  )
}
