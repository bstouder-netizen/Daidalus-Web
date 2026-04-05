interface ComponentCustomizerProps {
  selectedComponents: string[]
  componentDescriptions: Record<string, string>
  onDescriptionChange: (component: string, description: string) => void
}

export default function ComponentCustomizer({
  selectedComponents,
  componentDescriptions,
  onDescriptionChange,
}: ComponentCustomizerProps) {
  if (selectedComponents.length === 0) {
    return null
  }

  return (
    <div className="component-customizer">
      <h3>Component Details</h3>
      <p className="customizer-subtitle">Describe what each component should be named and what it will do</p>
      
      <div className="customizer-container">
        {selectedComponents.map(component => (
          <div key={component} className="customization-section">
            <label htmlFor={`component-${component}`} className="component-label">
              {component}
            </label>
            <textarea
              id={`component-${component}`}
              className="component-description"
              placeholder={`e.g., "${component}" button that submits the form and sends data to the server`}
              value={componentDescriptions[component] || ''}
              onChange={(e) => onDescriptionChange(component, e.target.value)}
              rows={3}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
