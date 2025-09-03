# Design Document

## Overview

The LinkedIn Post Saver Extension is a Chrome extension built with Manifest V3 that automatically captures LinkedIn posts and provides a privacy-first, keyboard-driven interface for organizing and searching saved content. The extension uses a local-first architecture with chrome.storage.local for data persistence and implements a non-intrusive sidebar interface that integrates seamlessly with LinkedIn's existing UI.

## Architecture

### High-Level Architecture

```mermaid
graph TB
    A[LinkedIn Page] --> B[Content Script]
    B --> C[Background Service Worker]
    C --> D[Chrome Storage API]
    B --> E[Sidebar Interface]
    E --> F[Search Engine]
    E --> G[Tag Manager]
    E --> H[Export/Import]
    F --> D
    G --> D
    H --> D
```

### Extension Components

1. **Content Script**: Injected into LinkedIn pages for DOM parsing and sidebar injection
2. **Background Service Worker**: Handles extension lifecycle and storage operations
3. **Sidebar Interface**: Main UI for viewing, organizing, and searching posts
4. **Storage Layer**: Abstraction over chrome.storage.local with data validation
5. **Search Engine**: Fuzzy search implementation with keyboard navigation
6. **Export/Import System**: Data portability with CSV/JSON support

## Components and Interfaces

### Content Script (`content-script.js`)

**Responsibilities:**
- Detect LinkedIn post URLs and trigger auto-capture
- Parse LinkedIn DOM to extract post metadata
- Inject and manage sidebar interface
- Handle keyboard shortcuts (Command+K)
- Communicate with background service worker

**Key Methods:**
```javascript
class LinkedInPostCapture {
  detectPostURL()           // Monitor URL changes for post detection
  extractPostData()         // Parse DOM for post metadata
  injectSidebar()          // Create and manage sidebar UI
  handleKeyboardShortcuts() // Process hotkey combinations
  updateSidebarRealTime()   // Sync sidebar with new captures
}
```

### Background Service Worker (`service-worker.js`)

**Responsibilities:**
- Manage extension lifecycle events
- Handle storage operations and data validation
- Process messages from content scripts
- Manage extension settings and configuration

**Key Methods:**
```javascript
class BackgroundService {
  handleInstallation()      // Initialize extension on install
  processStorageOperations() // Manage chrome.storage.local operations
  validatePostData()        // Ensure data integrity
  handleSettingsUpdates()   // Apply configuration changes
}
```

### Sidebar Interface (`sidebar.js`)

**Responsibilities:**
- Render post list with metadata and UI controls
- Handle user interactions (tagging, notes, search)
- Manage real-time updates and state synchronization
- Provide export/import functionality

**Key Methods:**
```javascript
class SidebarManager {
  renderPostList()          // Display posts with metadata
  handleTagOperations()     // Add/edit/remove tags
  manageNotes()            // Inline note editing with auto-save
  processSearch()          // Real-time search and filtering
  handleExportImport()     // Data portability operations
}
```

### Storage Layer (`storage.js`)

**Responsibilities:**
- Abstract chrome.storage.local operations
- Implement data validation and schema management
- Handle de-duplication and data integrity
- Manage storage quota and cleanup

**Key Methods:**
```javascript
class StorageManager {
  savePost(postData)        // Store post with de-duplication
  getPosts(filters)         // Retrieve posts with optional filtering
  updatePost(postId, data)  // Update existing post data
  deletePost(postId)        // Remove post from storage
  validateSchema(data)      // Ensure data structure integrity
  manageQuota()            // Handle storage limits
}
```

### Search Engine (`search.js`)

**Responsibilities:**
- Implement fuzzy search across post content
- Provide real-time filtering and keyboard navigation
- Handle search result ranking and highlighting
- Optimize performance for large datasets

**Key Methods:**
```javascript
class SearchEngine {
  performFuzzySearch(query) // Execute fuzzy search algorithm
  filterByTags(tags)        // Filter posts by tag selection
  rankResults(results)      // Sort results by relevance
  highlightMatches(text)    // Highlight search terms in results
}
```

## Data Models

### Post Data Schema

```javascript
const PostSchema = {
  id: String,              // Unique identifier (LinkedIn post ID)
  url: String,             // Full LinkedIn post URL
  posterName: String,      // Author's display name
  posterAvatar: String,    // Author's profile image URL
  timestamp: String,       // Relative timestamp (2h, 1d, etc.)
  capturedAt: Date,        // When the post was saved
  contentSnippet: String,  // First 200 characters of post content
  tags: Array<String>,     // User-assigned tags
  notes: String,           // User notes (optional)
  postType: String,        // 'post' or 'article'
  articleTitle: String     // Article title (if applicable)
}
```

### Settings Schema

```javascript
const SettingsSchema = {
  notifications: Boolean,           // Visual confirmation notifications
  searchHotkey: String,            // Configurable hotkey (default: 'Command+K')
  autoCapture: Boolean,            // Enable/disable auto-capture
  captureTypes: Array<String>,     // ['posts', 'articles']
  sidebarPosition: String,         // 'right' or 'left'
  theme: String                    // 'light' or 'dark'
}
```

### Tag Schema

```javascript
const TagSchema = {
  name: String,           // Tag display name
  color: String,          // Hex color code
  createdAt: Date,        // Tag creation timestamp
  usageCount: Number      // Number of posts with this tag
}
```

## Error Handling

### Storage Error Handling

- **Quota Exceeded**: Notify user and provide cleanup options
- **Corruption Detection**: Validate data integrity and attempt recovery
- **Permission Errors**: Guide user through permission restoration

### Network and DOM Error Handling

- **LinkedIn Layout Changes**: Graceful degradation with fallback selectors
- **Capture Failures**: Retry mechanism with exponential backoff
- **Sidebar Injection Failures**: Alternative mounting strategies

### User Input Validation

- **Tag Validation**: Prevent duplicate tags and invalid characters
- **Import Validation**: Verify file format and data structure
- **Settings Validation**: Ensure valid hotkey combinations and preferences

## Testing Strategy

### Unit Testing

- **Storage Operations**: Test CRUD operations and data validation
- **Search Algorithm**: Verify fuzzy search accuracy and performance
- **DOM Parsing**: Test post data extraction with various LinkedIn layouts
- **Tag Management**: Validate tag operations and color assignment

### Integration Testing

- **Content Script Integration**: Test sidebar injection and LinkedIn interaction
- **Storage Integration**: Verify data persistence and retrieval
- **Search Integration**: Test real-time search with large datasets
- **Export/Import Integration**: Validate data portability workflows

### End-to-End Testing

- **Auto-Capture Workflow**: Navigate to LinkedIn posts and verify capture
- **Search and Filter Workflow**: Test Command+K search with keyboard navigation
- **Tagging Workflow**: Add tags and notes, verify persistence
- **Export Workflow**: Export data and verify file contents

### Performance Testing

- **Large Dataset Performance**: Test with 1000+ posts for search responsiveness
- **Memory Usage**: Monitor extension memory footprint
- **LinkedIn Page Impact**: Ensure minimal performance impact on LinkedIn
- **Storage Efficiency**: Optimize data structure for storage space

### Browser Compatibility Testing

- **Chrome Versions**: Test across supported Chrome versions
- **LinkedIn Variations**: Test with different LinkedIn interface versions
- **Extension Permissions**: Verify minimal permission requirements
- **Manifest V3 Compliance**: Ensure full Manifest V3 compatibility

## Security Considerations

### Data Privacy

- **Local-Only Storage**: No external data transmission
- **Minimal Permissions**: Request only necessary LinkedIn domain access
- **User Data Control**: Provide clear data management options

### Content Security Policy

- **Strict CSP**: Implement restrictive content security policies
- **No Inline Scripts**: Avoid inline JavaScript execution
- **Secure Communication**: Use secure message passing between components

### LinkedIn Integration

- **Non-Intrusive Injection**: Avoid modifying LinkedIn's core functionality
- **Respectful DOM Access**: Use minimal DOM queries and modifications
- **Rate Limiting**: Implement capture rate limiting to avoid detection