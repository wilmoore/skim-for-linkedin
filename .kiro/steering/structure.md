# Project Structure

## Current Organization

```
.kiro/
├── specs/
│   └── linkedin-post-saver/
│       └── requirements.md
└── steering/
    ├── product.md
    ├── tech.md
    └── structure.md
.vscode/
└── settings.json
```

## Recommended Chrome Extension Structure

When implementing the extension, follow this standard structure:

```
src/
├── manifest.json              # Extension manifest (V3)
├── background/
│   └── service-worker.js      # Background service worker
├── content/
│   ├── content-script.js      # LinkedIn page injection
│   └── content-styles.css     # Sidebar styling
├── popup/
│   ├── popup.html            # Extension popup (if needed)
│   ├── popup.js
│   └── popup.css
├── sidebar/
│   ├── sidebar.html          # Main sidebar interface
│   ├── sidebar.js            # Sidebar logic
│   └── sidebar.css           # Sidebar styling
├── lib/
│   ├── storage.js            # Chrome storage utilities
│   ├── linkedin-parser.js    # LinkedIn DOM parsing
│   └── search.js             # Fuzzy search implementation
└── assets/
    ├── icons/                # Extension icons (16, 48, 128px)
    └── images/               # UI assets
```

## File Organization Principles

- **Separation of Concerns**: Distinct folders for different extension components
- **Modular Architecture**: Utility functions in separate modules
- **Asset Management**: Centralized assets folder for icons and images
- **Configuration**: Single manifest.json for extension configuration

## Development Workflow

1. **Specs First**: All features start with requirements in `.kiro/specs/`
2. **Steering Compliance**: Follow established patterns in `.kiro/steering/`
3. **Incremental Development**: Build and test components individually
4. **Local Testing**: Use Chrome developer mode for rapid iteration

## Key Considerations

- Keep content scripts lightweight for LinkedIn performance
- Organize CSS to avoid conflicts with LinkedIn's styles
- Structure storage utilities for easy data schema evolution
- Plan for future cloud sync integration in utility layer