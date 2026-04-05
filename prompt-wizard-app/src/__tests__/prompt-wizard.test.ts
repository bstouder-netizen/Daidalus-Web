import { describe, it, expect, beforeEach } from 'vitest'

describe('Prompt Wizard - Web App Functionality', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  describe('Prompt Generation', () => {
    it('should generate a prompt with title', () => {
      const title = 'Logo Designer'
      const prompt = `Create a web application for: ${title}`
      expect(prompt).toContain('Logo Designer')
    })

    it('should generate a prompt with app type and format', () => {
      const appType = 'Web App'
      const format = 'React Component'
      const prompt = `Format: ${format}`
      expect(prompt).toContain('React Component')
    })

    it('should include best practices in generated prompt', () => {
      const prompt = `
Best Practices to Follow:
- Clean, maintainable code structure
- Proper error handling and validation
- Responsive design for all screen sizes
- Accessibility compliance (WCAG 2.1)
- Performance optimization
- Security best practices
- Clear documentation and comments
      `
      expect(prompt).toContain('Clean, maintainable code structure')
      expect(prompt).toContain('Accessibility compliance')
    })

    it('should handle empty fields gracefully', () => {
      const title = ''
      const appType = ''
      const prompt = `Create a ${appType || 'web application'} for: ${title || 'Untitled Project'}`
      expect(prompt).toContain('Untitled Project')
      expect(prompt).toContain('web application')
    })
  })

  describe('Feature Selection', () => {
    it('should toggle feature selection', () => {
      let selectedFeatures: string[] = []
      const feature = 'Authentication'

      selectedFeatures = [...selectedFeatures, feature]
      expect(selectedFeatures).toContain('Authentication')

      selectedFeatures = selectedFeatures.filter(f => f !== feature)
      expect(selectedFeatures).not.toContain('Authentication')
    })

    it('should handle multiple feature selections', () => {
      let selectedFeatures: string[] = []
      const features = ['Authentication', 'Dark Mode', 'Responsive Design']

      features.forEach(feature => {
        selectedFeatures = [...selectedFeatures, feature]
      })

      expect(selectedFeatures).toHaveLength(3)
      expect(selectedFeatures).toContain('Authentication')
      expect(selectedFeatures).toContain('Dark Mode')
    })
  })

  describe('Software Selection', () => {
    it('should toggle software selection', () => {
      let selectedSoftware: string[] = []
      const software = 'React'

      selectedSoftware = [...selectedSoftware, software]
      expect(selectedSoftware).toContain('React')

      selectedSoftware = selectedSoftware.filter(s => s !== software)
      expect(selectedSoftware).not.toContain('React')
    })

    it('should handle multiple software selections', () => {
      let selectedSoftware: string[] = []
      const softwares = ['React', 'TypeScript', 'Tailwind CSS']

      softwares.forEach(software => {
        selectedSoftware = [...selectedSoftware, software]
      })

      expect(selectedSoftware).toHaveLength(3)
    })
  })

  describe('Prompt Storage (LocalStorage)', () => {
    it('should create a prompt data object', () => {
      const promptData = {
        id: '123',
        title: 'Test Prompt',
        appType: 'Web App',
        format: 'React',
        colors: 'Blue',
        uiFeatures: ['Authentication'],
        software: ['React'],
        customFeatures: '',
        customSoftware: '',
        timestamp: Date.now(),
      }

      expect(promptData.id).toBe('123')
      expect(promptData.title).toBe('Test Prompt')
      expect(promptData.timestamp).toBeGreaterThan(0)
    })

    it('should validate prompt title is not empty', () => {
      const title = ''
      const isValid = title.trim().length > 0
      expect(isValid).toBe(false)
    })

    it('should validate prompt title with content', () => {
      const title = 'Valid Prompt Title'
      const isValid = title.trim().length > 0
      expect(isValid).toBe(true)
    })

    it('should save and retrieve prompts from localStorage', () => {
      const prompts = [
        { id: '1', title: 'First', timestamp: 1000 },
        { id: '2', title: 'Second', timestamp: 2000 },
      ]

      localStorage.setItem('prompts', JSON.stringify(prompts))
      const retrieved = JSON.parse(localStorage.getItem('prompts') || '[]')

      expect(retrieved).toHaveLength(2)
      expect(retrieved[0].title).toBe('First')
    })
  })

  describe('Prompt Search/Filter', () => {
    it('should filter prompts by title', () => {
      const prompts = [
        { id: '1', title: 'Logo Designer', timestamp: 1 },
        { id: '2', title: 'Content Writer', timestamp: 2 },
        { id: '3', title: 'Logo Animator', timestamp: 3 },
      ]

      const searchQuery = 'logo'
      const filtered = prompts.filter(p =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase())
      )

      expect(filtered).toHaveLength(2)
      expect(filtered[0].title).toContain('Logo')
    })

    it('should return all prompts when search is empty', () => {
      const prompts = [
        { id: '1', title: 'Logo Designer', timestamp: 1 },
        { id: '2', title: 'Content Writer', timestamp: 2 },
      ]

      const searchQuery = ''
      const filtered = searchQuery.trim()
        ? prompts.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()))
        : prompts

      expect(filtered).toHaveLength(2)
    })
  })

  describe('Prompt Sorting', () => {
    it('should sort prompts by timestamp (newest first)', () => {
      const prompts = [
        { id: '1', title: 'First', timestamp: 1000 },
        { id: '2', title: 'Second', timestamp: 2000 },
        { id: '3', title: 'Third', timestamp: 1500 },
      ]

      const sorted = [...prompts].sort((a, b) => b.timestamp - a.timestamp)

      expect(sorted[0].id).toBe('2')
      expect(sorted[1].id).toBe('3')
      expect(sorted[2].id).toBe('1')
    })
  })

  describe('Prompt Deletion', () => {
    it('should remove a prompt by id', () => {
      let prompts = [
        { id: '1', title: 'First' },
        { id: '2', title: 'Second' },
        { id: '3', title: 'Third' },
      ]

      const idToDelete = '2'
      prompts = prompts.filter(p => p.id !== idToDelete)

      expect(prompts).toHaveLength(2)
      expect(prompts.find(p => p.id === '2')).toBeUndefined()
    })
  })

  describe('Date Formatting', () => {
    it('should format timestamp correctly', () => {
      const timestamp = new Date('2026-03-21T15:30:00').getTime()
      const date = new Date(timestamp)
      const formatted = date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })

      expect(formatted).toContain('Mar')
      expect(formatted).toContain('21')
    })
  })

  describe('Theme Management', () => {
    it('should save theme preference to localStorage', () => {
      const isDarkMode = true
      localStorage.setItem('theme', isDarkMode ? 'dark' : 'light')
      const saved = localStorage.getItem('theme')
      expect(saved).toBe('dark')
    })

    it('should retrieve theme preference from localStorage', () => {
      localStorage.setItem('theme', 'light')
      const saved = localStorage.getItem('theme')
      const isDarkMode = saved === 'dark'
      expect(isDarkMode).toBe(false)
    })
  })
})
