interface Template {
  id: string
  name: string
  role: string
  description: string
  appType: string
  format: string
  colors: string
  uiFeatures: string[]
  uiComponents: string[]
  software: string[]
}

interface PromptTemplatesProps {
  onSelectTemplate: (template: Template) => void
}

const TEMPLATES: Template[] = [
  {
    id: 'ui-designer',
    name: 'UI Designer',
    role: 'UI/UX Designer',
    description: 'Perfect for designing user interfaces with focus on components and visual design',
    appType: 'Web App',
    format: 'React with Figma',
    colors: 'Modern color palette with primary, secondary, and accent colors',
    uiFeatures: ['Dark Mode', 'Responsive Design', 'Animations', 'Accessibility'],
    uiComponents: ['Button', 'Input Field', 'Card', 'Modal/Dialog', 'Navbar', 'Sidebar', 'Tooltip'],
    software: ['React', 'Tailwind CSS', 'TypeScript'],
  },
  {
    id: 'backend-dev',
    name: 'Backend Developer',
    role: 'Backend Developer',
    description: 'Ideal for building robust backend systems with API design and database integration',
    appType: 'REST API',
    format: 'Node.js/Express',
    colors: 'N/A - Backend focused',
    uiFeatures: ['Real-time Updates', 'Authentication'],
    uiComponents: [],
    software: ['Node.js', 'TypeScript', 'Python'],
  },
  {
    id: 'data-scientist',
    name: 'Data Scientist',
    role: 'Data Scientist',
    description: 'For building data visualization dashboards and analytics applications',
    appType: 'Dashboard',
    format: 'React with D3.js',
    colors: 'Professional color scheme for data visualization',
    uiFeatures: ['Real-time Updates', 'Search', 'Responsive Design'],
    uiComponents: ['Table', 'Card', 'Form', 'Pagination'],
    software: ['React', 'Python', 'TypeScript'],
  },
  {
    id: 'mobile-dev',
    name: 'Mobile Developer',
    role: 'Mobile App Developer',
    description: 'For creating mobile-first applications with touch-friendly interfaces',
    appType: 'Mobile App',
    format: 'React Native',
    colors: 'Vibrant, mobile-optimized colors',
    uiFeatures: ['Dark Mode', 'Responsive Design', 'Animations'],
    uiComponents: ['Button', 'Input Field', 'Card', 'Modal/Dialog', 'Toggle Switch'],
    software: ['React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'fullstack-dev',
    name: 'Full Stack Developer',
    role: 'Full Stack Developer',
    description: 'Complete web application with frontend, backend, and database',
    appType: 'Full Stack Web App',
    format: 'Next.js',
    colors: 'Modern, professional color scheme',
    uiFeatures: ['Authentication', 'Dark Mode', 'Responsive Design', 'Real-time Updates'],
    uiComponents: ['Button', 'Input Field', 'Form', 'Table', 'Modal/Dialog', 'Navbar', 'Card'],
    software: ['React', 'Node.js', 'TypeScript', 'Tailwind CSS', 'Next.js'],
  },
]

export default function PromptTemplates({ onSelectTemplate }: PromptTemplatesProps) {
  return (
    <div className="templates-container">
      <div className="templates-header">
        <h3>Quick Start Templates</h3>
        <p>Select a template to quickly populate the form for your role</p>
      </div>
      
      <div className="templates-grid">
        {TEMPLATES.map(template => (
          <button
            key={template.id}
            className="template-card"
            onClick={() => onSelectTemplate(template)}
            title={template.description}
          >
            <div className="template-name">{template.name}</div>
            <div className="template-description">{template.description}</div>
          </button>
        ))}
      </div>
    </div>
  )
}
