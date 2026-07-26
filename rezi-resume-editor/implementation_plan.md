# Formatting Toolbar Implementation

This plan outlines the steps to build a comprehensive formatting toolbar matching the Rezi design, allowing dynamic control over the resume's appearance.

## User Review Required

> [!IMPORTANT]  
> Please review the proposed formatting options and UI placement below. Once approved, I will implement these features.

## Proposed Changes

### 1. State Management (app.js)
I will expand the application state to track all formatting preferences and ensure they are saved to your local storage:
```javascript
format: {
  fontFamily: 'Merriweather', // Dropdown: Merriweather, Inter, Source Sans Pro
  fontSize: 11,               // Number: 9 to 14
  accentColor: '#1e59c1',     // Hex color picker
  lineHeight: 1.6,            // Dropdown: Tight, Normal, Relaxed
  sectionSpacing: 16,         // Dropdown: Compact, Normal, Spacious
  showIndent: false,          // Boolean toggle
  showDivider: true,          // Boolean toggle
  paperSize: 'a4'             // Dropdown: A4, US Letter
}
```

### 2. Toolbar UI (app.js & styles.css)
I will inject a new formatting toolbar into the main editor header area. It will feature:
- A **Font Selector** dropdown.
- A **Font Size** control group (`- [11] +`).
- An **Accent Color** picker (using a custom-styled color input).
- A **FORMAT** dropdown menu containing layout options:
  - Line Height
  - Section Spacing
  - Show Indent toggle
  - Show Section Divider toggle
  - Paper Size selector

### 3. Dynamic Rendering Engine (styles.css)
I will modify the `.resume-page` styling to be driven entirely by CSS variables. When you change a setting in the toolbar, JavaScript will update these variables, providing instant, real-time visual feedback on the resume preview. 

For example:
- `--resume-font-family`
- `--resume-base-size`
- `--resume-accent-color`
- `--resume-section-margin`
- `--resume-line-height`

### 4. HTML to PDF Configuration
I will ensure that changes to the Paper Size (A4 vs US Letter) dynamically update both the screen preview dimensions and the `html2pdf.js` export configuration so the downloaded file matches perfectly.

## Verification Plan
1. Test all toolbar inputs to ensure they instantly update the preview pane.
2. Verify that formatting preferences are saved and persist after refreshing the page.
3. Download a PDF and verify that the selected font, color, and spacing are accurately captured in the exported file.
