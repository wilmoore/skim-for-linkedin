# Technology Stack

## Platform
- **Chrome Extension** (Manifest V3)
- **Target Environment**: LinkedIn web platform

## Core Technologies
- **TypeScript** for extension logic
- **Web Components** for sidebar interface
- **Chrome Extension APIs**:
  - `chrome.storage.local` for data persistence
  - Content scripts for LinkedIn page interaction
  - Side panel or injected sidebar implementation

## Data Storage
- **Local Storage**: chrome.storage.local (primary)
- **No Backend**: Local-first architecture
- **Future Consideration**: Optional Supabase integration for cloud sync

## Architecture Patterns
- **Content Script Pattern**: Inject functionality into LinkedIn pages
- **Message Passing**: Communication between content scripts and extension
- **Local-First Design**: All data operations happen locally
- **Privacy by Design**: Minimal permissions, no external data transmission

## Development Guidelines
- Use Manifest V3 best practices
- Implement proper error handling for Chrome API calls
- Design for performance with large datasets (1000+ posts)
- Follow Chrome extension security guidelines
- Maintain compatibility with LinkedIn's dynamic content loading

## Common Commands
Since this is a Chrome extension project, typical development commands would include:
- Load extension in Chrome developer mode for testing
- Use Chrome DevTools for debugging content scripts
- Test with chrome://extensions for extension management
- Validate manifest.json structure