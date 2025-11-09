# Design Guidelines: PARADISEC Language Learning Flashcard App

## Design Approach

**Selected Approach**: Design System-Based (Material Design principles) with inspiration from modern learning platforms like Quizlet, Duolingo, and Notion. This utility-focused application prioritizes information clarity, learning effectiveness, and intuitive navigation over decorative elements.

**Core Principles**:
- Information hierarchy that guides focus to study content
- Minimal distraction during study sessions
- Clear progress feedback and motivation
- Accessible, readable typography for language learning
- Consistent, predictable interactions

---

## Typography System

**Font Families**:
- Primary: Inter or system fonts (-apple-system, BlinkMacSystemFont, "Segoe UI") for UI elements
- Content: Noto Sans or similar for maximum language character support

**Hierarchy**:
- Page titles: text-3xl or text-4xl, font-bold
- Section headers: text-xl or text-2xl, font-semibold
- Flashcard content (front/back): text-2xl to text-4xl, font-medium (large, readable)
- Metadata/labels: text-sm, font-medium
- Body text: text-base
- Captions: text-xs or text-sm

---

## Layout & Spacing System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 24 (p-2, p-4, m-6, gap-8, etc.)

**Container Structure**:
- Max width: max-w-7xl for main content areas
- Flashcard container: max-w-2xl to max-w-3xl (centered, focused view)
- Padding: px-4 md:px-6 lg:px-8 for responsive edge spacing
- Section spacing: py-8 to py-12 between major sections

**Grid Layouts**:
- Filter controls: flex with gap-4
- Card deck preview: grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4
- Statistics dashboard: grid grid-cols-2 md:grid-cols-4 gap-6

---

## Component Library

### Navigation
**Header** (sticky top-0):
- Logo/title left-aligned
- Navigation links: Study, Browse, Progress, Settings
- User progress indicator (cards studied today)
- Search bar (expandable on mobile)
- Height: h-16, with px-6 horizontal padding

### Flashcard Component (Hero Element)
**Structure**:
- Card container: min-h-[400px] md:min-h-[500px], aspect-video or aspect-[3/2]
- Rounded corners: rounded-2xl
- Shadow: shadow-xl with hover:shadow-2xl
- Flip animation: 3D transform, transition-all duration-500
- Front/Back: Centered content with p-8 to p-12

**Card Content Layout**:
- Main text: Centered, generous line-height (leading-relaxed)
- Metadata footer: Absolute bottom positioning, text-sm, flex justify-between
- Audio button: Top-right or bottom-center, icon size w-12 h-12

### Study Mode Controls
**Bottom Navigation Bar** (fixed bottom):
- Previous/Next buttons (icon + text on desktop, icon only on mobile)
- Flip card button (center, primary action)
- Star/favorite toggle
- Keyboard shortcuts hint (subtle, text-xs)
- Height: h-20, backdrop-blur-sm

### Progress Tracking
**Progress Bar**:
- Linear bar: h-2 rounded-full, full width
- Circular progress: For daily goals (w-24 h-24)
- Stats cards: Grid layout with number (text-3xl font-bold) and label below

### Filtering & Search
**Filter Panel**:
- Collapsible sidebar or modal on mobile
- Checkbox groups for languages/categories
- Range sliders for difficulty
- Search input: Full-width, h-12, rounded-lg

### Data Display
**Card List View** (Browse Mode):
- Cards in grid: Each card min-h-[200px], preview of content
- Hover effect: scale-105 transform
- Click target: Entire card area

**Metadata Display**:
- Key-value pairs: Grid or flex layout with gap-2
- Labels: font-medium, smaller text
- Values: Regular weight, slightly larger

### Modals & Overlays
**Statistics Dashboard Modal**:
- Full-screen overlay on mobile, centered card (max-w-4xl) on desktop
- Charts: Use simple bar/line charts, not overly complex
- Close button: Top-right, clear icon

### Audio Player
**Compact Player**:
- Icon button to play/pause
- Waveform visualization (optional, if simple)
- Loading state indicator
- Positioned within flashcard or as persistent bottom player

---

## Interactions & States

**Flashcard Flip**: 3D rotate on click/tap, smooth easing (ease-in-out)
**Card Navigation**: Slide transition when moving between cards (translateX animation)
**Hover States**: Subtle scale or shadow enhancement, no elaborate effects
**Focus States**: Clear outline for keyboard navigation (ring-2 ring-offset-2)
**Loading**: Skeleton screens for card loading, spinner for data fetch

---

## Responsive Behavior

**Mobile (< 768px)**:
- Single column layouts
- Stacked navigation (hamburger menu)
- Larger touch targets (min h-12 for buttons)
- Flashcard fills most of viewport (min-h-[70vh])

**Tablet (768px - 1024px)**:
- 2-column grids where appropriate
- Visible sidebar for filters (collapsible)

**Desktop (> 1024px)**:
- 3-4 column grids for card previews
- Persistent sidebar navigation
- Larger flashcard display area

---

## Key Page Layouts

### Study Page (Primary View)
- Centered flashcard (hero element)
- Minimal surrounding UI
- Progress indicator at top (slim bar)
- Navigation controls at bottom
- Escape distractions: No sidebar during active study

### Browse/Library Page
- Grid of card previews
- Left sidebar: Filters and collections
- Top: Search bar and view toggles (grid/list)
- Pagination at bottom

### Progress Dashboard
- Top: Summary statistics (cards studied, streak, accuracy)
- Charts: Study history over time
- Sections: Difficult cards, achievements, daily goals

### Settings/Profile
- Standard form layout
- Sections with clear headers
- Toggle switches for preferences
- Save button (sticky or bottom-right)

---

## Attribution Section
**Footer Component**:
- PARADISEC credit: Prominent placement
- Collection details: GA3 collection link
- Terms of use link
- Height: auto, py-8 to py-12

---

## Accessibility

- Minimum text contrast ratios
- Keyboard navigation for all study functions
- ARIA labels for audio controls and flashcard state
- Screen reader announcements for card flips and navigation
- Focus trapping in modals

---

## Performance Considerations

- Lazy load cards outside viewport
- Optimize audio file loading (preload next card)
- Minimal animations during study mode
- Efficient API data caching