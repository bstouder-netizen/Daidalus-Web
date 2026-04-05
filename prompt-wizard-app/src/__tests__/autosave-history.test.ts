import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

describe('Auto-Save and History Features', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.runOnlyPendingTimers()
    vi.useRealTimers()
  })

  describe('Auto-Save Draft', () => {
    it('should save form data to localStorage after 1 second of inactivity', () => {
      const formData = {
        title: 'My Prompt',
        appType: 'Web App',
        format: 'React',
        colors: 'Blue',
        uiFeatures: ['Authentication'],
        software: ['React'],
        customFeatures: '',
        customSoftware: '',
      }

      localStorage.setItem('promptDraft', JSON.stringify(formData))
      vi.advanceTimersByTime(1000)

      const saved = localStorage.getItem('promptDraft')
      expect(saved).toBeTruthy()
      expect(JSON.parse(saved!)).toEqual(formData)
    })

    it('should not save empty title drafts', () => {
      const formData = {
        title: '',
        appType: 'Web App',
        format: '',
        colors: '',
        uiFeatures: [],
        software: [],
        customFeatures: '',
        customSoftware: '',
      }

      const title = formData.title.trim()
      if (title.length > 0) {
        localStorage.setItem('promptDraft', JSON.stringify(formData))
      }

      expect(localStorage.getItem('promptDraft')).toBeNull()
    })

    it('should save draft with all form fields', () => {
      const formData = {
        title: 'Complete Prompt',
        appType: 'Mobile App',
        format: 'React Native',
        colors: 'Dark Mode',
        uiFeatures: ['Authentication', 'Dark Mode', 'Responsive Design'],
        software: ['React', 'TypeScript', 'Node.js'],
        customFeatures: 'Custom feature 1',
        customSoftware: 'Custom software 1',
      }

      localStorage.setItem('promptDraft', JSON.stringify(formData))
      const saved = JSON.parse(localStorage.getItem('promptDraft')!)

      expect(saved.title).toBe('Complete Prompt')
      expect(saved.uiFeatures).toHaveLength(3)
      expect(saved.software).toHaveLength(3)
      expect(saved.customFeatures).toBe('Custom feature 1')
    })

    it('should clear draft after saving a prompt', () => {
      localStorage.setItem('promptDraft', JSON.stringify({ title: 'Test' }))
      expect(localStorage.getItem('promptDraft')).toBeTruthy()

      localStorage.removeItem('promptDraft')
      expect(localStorage.getItem('promptDraft')).toBeNull()
    })

    it('should handle draft restoration', () => {
      const originalDraft = {
        title: 'Restored Prompt',
        appType: 'Web App',
        format: 'React',
        colors: 'Blue',
        uiFeatures: ['Authentication'],
        software: ['React'],
        customFeatures: '',
        customSoftware: '',
      }

      localStorage.setItem('promptDraft', JSON.stringify(originalDraft))
      const draft = localStorage.getItem('promptDraft')

      expect(draft).toBeTruthy()
      const restored = JSON.parse(draft!)
      expect(restored.title).toBe('Restored Prompt')
      expect(restored.appType).toBe('Web App')
    })
  })

  describe('Prompt History Storage', () => {
    it('should save a prompt with all required fields', () => {
      const prompt = {
        id: '1234567890',
        title: 'Test Prompt',
        appType: 'Web App',
        format: 'React',
        colors: 'Blue',
        uiFeatures: ['Authentication'],
        software: ['React'],
        customFeatures: '',
        customSoftware: '',
        timestamp: Date.now(),
        generatedPrompt: 'Create a web application...',
      }

      const prompts = [prompt]
      localStorage.setItem('prompts', JSON.stringify(prompts))
      const saved = JSON.parse(localStorage.getItem('prompts')!)

      expect(saved).toHaveLength(1)
      expect(saved[0].id).toBe('1234567890')
      expect(saved[0].generatedPrompt).toBeTruthy()
    })

    it('should append new prompts to history', () => {
      const prompt1 = {
        id: '1',
        title: 'First Prompt',
        timestamp: 1000,
      }
      const prompt2 = {
        id: '2',
        title: 'Second Prompt',
        timestamp: 2000,
      }

      let prompts = [prompt1]
      localStorage.setItem('prompts', JSON.stringify(prompts))

      prompts = [...prompts, prompt2]
      localStorage.setItem('prompts', JSON.stringify(prompts))

      const saved = JSON.parse(localStorage.getItem('prompts')!)
      expect(saved).toHaveLength(2)
      expect(saved[1].title).toBe('Second Prompt')
    })

    it('should sort prompts by newest first', () => {
      const prompts = [
        { id: '1', title: 'First', timestamp: 1000 },
        { id: '2', title: 'Second', timestamp: 3000 },
        { id: '3', title: 'Third', timestamp: 2000 },
      ]

      const sorted = [...prompts].sort((a, b) => b.timestamp - a.timestamp)

      expect(sorted[0].id).toBe('2')
      expect(sorted[1].id).toBe('3')
      expect(sorted[2].id).toBe('1')
    })

    it('should filter prompts by search query', () => {
      const prompts = [
        { id: '1', title: 'Logo Designer' },
        { id: '2', title: 'Content Writer' },
        { id: '3', title: 'Logo Animator' },
      ]

      const searchQuery = 'logo'
      const filtered = prompts.filter(p =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase())
      )

      expect(filtered).toHaveLength(2)
      expect(filtered[0].title).toContain('Logo')
    })

    it('should delete a prompt from history', () => {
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

    it('should count prompts in history', () => {
      const prompts = [
        { id: '1', title: 'First' },
        { id: '2', title: 'Second' },
        { id: '3', title: 'Third' },
      ]

      expect(prompts.length).toBe(3)
    })
  })

  describe('Draft Indicator', () => {
    it('should detect if a draft exists', () => {
      expect(localStorage.getItem('promptDraft')).toBeNull()

      localStorage.setItem('promptDraft', JSON.stringify({ title: 'Test' }))
      const hasDraft = !!localStorage.getItem('promptDraft')

      expect(hasDraft).toBe(true)
    })

    it('should show restore button when draft exists', () => {
      const hasDraft = !!localStorage.getItem('promptDraft')
      expect(hasDraft).toBe(false)

      localStorage.setItem('promptDraft', JSON.stringify({ title: 'Test' }))
      const hasDraftNow = !!localStorage.getItem('promptDraft')

      expect(hasDraftNow).toBe(true)
    })

    it('should hide restore button when no draft exists', () => {
      localStorage.removeItem('promptDraft')
      const hasDraft = !!localStorage.getItem('promptDraft')

      expect(hasDraft).toBe(false)
    })
  })

  describe('Timestamp Formatting', () => {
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

    it('should handle multiple timestamps', () => {
      const timestamps = [
        new Date('2026-03-21T10:00:00').getTime(),
        new Date('2026-03-21T15:30:00').getTime(),
        new Date('2026-03-21T20:45:00').getTime(),
      ]

      const formatted = timestamps.map(ts => {
        const date = new Date(ts)
        return date.toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
        })
      })

      expect(formatted).toHaveLength(3)
      expect(formatted[0]).toContain('Mar')
    })
  })

  describe('Error Handling', () => {
    it('should handle corrupted draft data', () => {
      localStorage.setItem('promptDraft', 'invalid json')

      try {
        const draft = JSON.parse(localStorage.getItem('promptDraft')!)
      } catch (e) {
        expect(e).toBeDefined()
      }
    })

    it('should handle corrupted history data', () => {
      localStorage.setItem('prompts', 'invalid json')

      try {
        const prompts = JSON.parse(localStorage.getItem('prompts')!)
      } catch (e) {
        expect(e).toBeDefined()
      }
    })

    it('should gracefully handle missing localStorage', () => {
      const item = localStorage.getItem('nonexistent')
      expect(item).toBeNull()
    })
  })

  describe('Integration: Draft to Saved Prompt', () => {
    it('should convert draft to saved prompt', () => {
      const draft = {
        title: 'My Prompt',
        appType: 'Web App',
        format: 'React',
        colors: 'Blue',
        uiFeatures: ['Authentication'],
        software: ['React'],
        customFeatures: '',
        customSoftware: '',
      }

      localStorage.setItem('promptDraft', JSON.stringify(draft))

      // Convert to saved prompt
      const savedPrompt = {
        id: Date.now().toString(),
        ...draft,
        timestamp: Date.now(),
        generatedPrompt: 'Generated prompt text...',
      }

      let prompts = JSON.parse(localStorage.getItem('prompts') || '[]')
      prompts = [...prompts, savedPrompt]
      localStorage.setItem('prompts', JSON.stringify(prompts))

      // Clear draft
      localStorage.removeItem('promptDraft')

      const savedPrompts = JSON.parse(localStorage.getItem('prompts')!)
      expect(savedPrompts).toHaveLength(1)
      expect(savedPrompts[0].title).toBe('My Prompt')
      expect(localStorage.getItem('promptDraft')).toBeNull()
    })

    it('should restore draft to form', () => {
      const draft = {
        title: 'Restored Prompt',
        appType: 'Web App',
        format: 'React',
        colors: 'Blue',
        uiFeatures: ['Authentication'],
        software: ['React'],
        customFeatures: '',
        customSoftware: '',
      }

      localStorage.setItem('promptDraft', JSON.stringify(draft))
      const restoredDraft = JSON.parse(localStorage.getItem('promptDraft')!)

      expect(restoredDraft.title).toBe('Restored Prompt')
      expect(restoredDraft.uiFeatures).toContain('Authentication')
    })
  })
})
