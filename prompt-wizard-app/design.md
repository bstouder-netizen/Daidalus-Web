# Prompt Wizard - Mobile App Design

## Overview
Prompt Wizard is a web-based mobile app for creating high-quality AI prompts through guided questions. The app follows iOS Human Interface Guidelines and is optimized for portrait orientation and one-handed usage.

## Screen List

1. **Home Screen** - Main wizard interface with guided questions
2. **Prompt Preview Screen** - Display the generated prompt with copy functionality
3. **History Screen** - Left sidebar showing saved prompts
4. **Settings Screen** - App preferences and theme

## Primary Content and Functionality

### Home Screen (Main Wizard)
- **Left Sidebar (History Panel)**: 
  - List of saved prompts with timestamps
  - Delete prompt button
  - Search/filter functionality
  - Similar to Manus app design
  
- **Main Content Area**:
  - **Section 1: Prompt Title**
    - Text input for naming the prompt
    - Placeholder: "e.g., Logo Designer, Content Writer"
  
  - **Section 2: App Description & Format**
    - Text input for app type (e.g., "Web App", "Mobile App", "API")
    - Text input for format (e.g., "React Component", "Python Script")
    - Color picker for brand colors (primary, secondary, accent)
    - Input for additional styling preferences
  
  - **Section 3: UI Features**
    - Multi-select checkboxes for common features:
      - Authentication
      - Dark Mode
      - Responsive Design
      - Animations
      - Accessibility Features
      - Real-time Updates
      - File Upload
      - Search Functionality
    - Custom feature input field
  
  - **Section 4: Software/Tools**
    - Multi-select for target software:
      - React
      - Vue
      - Angular
      - Python
      - Node.js
      - TypeScript
      - Tailwind CSS
      - etc.
    - Custom software input field
  
  - **Section 5: Generated Prompt Preview**
    - Read-only text area showing the compiled prompt
    - Auto-updates as user fills sections
    - Shows best practices applied
  
  - **Bottom Action Buttons**:
    - Copy Prompt (with haptic feedback)
    - Save Prompt (stores to history)
    - Clear All (resets form)
    - Share (system share sheet)

### Prompt Preview Screen
- Full-screen view of generated prompt
- Large copy button with visual feedback
- Edit button to go back to wizard
- Share button

### History Screen (Left Sidebar)
- List of saved prompts
- Timestamp for each
- Tap to load prompt into wizard
- Swipe to delete
- Search bar at top

## Key User Flows

### Flow 1: Create and Save a Prompt
1. User taps "New Prompt" or starts on Home Screen
2. Enters prompt title
3. Fills in app description, format, and colors
4. Selects UI features
5. Selects software/tools
6. Reviews generated prompt in preview section
7. Taps "Save Prompt" → prompt added to history
8. Taps "Copy Prompt" → copied to clipboard with confirmation

### Flow 2: Load and Edit Saved Prompt
1. User taps a prompt in history sidebar
2. Wizard form populates with saved data
3. User can modify any section
4. Changes reflected in preview
5. Taps "Save Prompt" to update or "Copy Prompt" to use

### Flow 3: Share Prompt
1. User generates prompt
2. Taps "Share" button
3. System share sheet opens
4. User selects app (Messages, Email, Notes, etc.)
5. Prompt text is shared

## Color Choices
- **Primary**: #0a7ea4 (Professional Blue)
- **Secondary**: #06b6d4 (Cyan)
- **Accent**: #f59e0b (Amber)
- **Background**: #ffffff (Light) / #151718 (Dark)
- **Surface**: #f5f5f5 (Light) / #1e2022 (Dark)
- **Text**: #11181c (Light) / #ecedee (Dark)
- **Muted**: #687076 (Light) / #9ba1a6 (Dark)
- **Success**: #22c55e (Green)
- **Error**: #ef4444 (Red)

## Best Practices Applied
- Prompt includes context and role definition
- Specifies output format
- Includes constraints and limitations
- Requests examples or templates
- Emphasizes quality and clarity
- Includes software-specific best practices
