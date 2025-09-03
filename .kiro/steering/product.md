---
inclusion: always
---

# Product Guidelines

## LinkedIn Post Saver Extension

A privacy-first Chrome extension for LinkedIn power users to automatically capture, organize, and search LinkedIn posts. All functionality must prioritize local storage and seamless LinkedIn integration.

## Core Product Principles

- **Privacy by Design**: Never transmit user data externally; use chrome.storage.local exclusively
- **Zero-Friction Capture**: Auto-save posts without user intervention or UI disruption
- **Power User Experience**: Keyboard-first navigation with Command+K search paradigm
- **LinkedIn Native Feel**: UI should blend seamlessly with LinkedIn's design system
- **Performance First**: Handle 1000+ posts without performance degradation

## Feature Requirements

### Auto-Capture System
- Capture post URL, author, content, timestamp, and engagement metrics
- Trigger on scroll/view events, not clicks
- Handle LinkedIn's dynamic content loading and infinite scroll
- Respect LinkedIn's rate limiting and DOM structure changes

### Search & Organization
- Implement fuzzy search across all captured content
- Support tagging system with autocomplete
- Enable personal notes on saved posts
- Provide filtering by date, author, and engagement level

### Data Management
- Export to CSV/JSON formats
- Import/merge functionality for data portability
- Data schema versioning for future migrations
- Cleanup tools for managing storage limits

## User Experience Standards

- **Keyboard Navigation**: All features accessible via keyboard shortcuts
- **Visual Feedback**: Clear indicators for saved posts and search results
- **Error Handling**: Graceful degradation when LinkedIn updates break functionality
- **Performance**: Sub-100ms search response times
- **Accessibility**: Screen reader compatible interface

## Technical Constraints

- Maximum 10MB chrome.storage.local usage
- No external API dependencies
- Compatible with LinkedIn's CSP policies
- Minimal DOM manipulation to avoid detection
- Graceful handling of LinkedIn UI changes