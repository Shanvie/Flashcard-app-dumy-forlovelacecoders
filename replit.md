# PARADISEC Language Learning Flashcard App

## Overview

A modern, responsive flashcard application that transforms linguistic data from the PARADISEC GA3 collection into interactive study cards. The app helps users learn endangered languages through spaced repetition, audio playback, and multiple study modes.

**Status**: In Development  
**Last Updated**: 2025-01-09

## Project Architecture

### Tech Stack

**Frontend:**
- React 18 with TypeScript
- Wouter for routing
- TanStack Query v5 for data fetching and caching
- Tailwind CSS for styling
- Shadcn UI components
- Framer Motion for animations
- Lucide React for icons

**Backend:**
- Express.js server
- In-memory storage (MemStorage)
- GraphQL integration with PARADISEC API
- Node-cache for API response caching

**Data Source:**
- PARADISEC GraphQL API: https://catalog.paradisec.org.au/graphql
- GA3 Collection items with linguistic materials

### Design System

- **Primary Font**: Inter for UI, Noto Sans for language content
- **Color Scheme**: Blue primary (217 91% 60%) with learning-focused palette
- **Design Philosophy**: Minimalist, distraction-free study experience
- **Key Features**: 3D flip animations, dark mode support, responsive design

## Features

### MVP Features (Current Implementation)

1. **Data Integration**
   - Fetches GA3 collection data from PARADISEC GraphQL API
   - Transforms collection items into flashcard format
   - Caches API responses for performance

2. **Interactive Flashcard System**
   - 3D flip animation (Space to flip)
   - Large, readable text optimized for language learning
   - Audio playback for items with audio files
   - Star/favorite functionality

3. **Three Study Modes**
   - **Browse Mode**: Sequential navigation through all cards
   - **Quiz Mode**: Randomized card order for testing
   - **Practice Mode**: Focus on starred/favorited cards only

4. **Progress Tracking**
   - Cards studied counter
   - Study statistics and confidence levels
   - Starred cards management
   - Local storage persistence

5. **Search & Filter**
   - Full-text search across card content
   - Filter by language
   - Filter by region
   - Sort options (recent, alphabetical, random)

6. **Responsive Design**
   - Mobile-first approach
   - Keyboard shortcuts (Space, Arrow keys)
   - Touch-friendly interactions
   - Bottom navigation on mobile

7. **PARADISEC Attribution**
   - Prominent footer with collection credits
   - Links to collection and terms of use
   - Proper data attribution

8. **Accessibility**
   - ARIA labels for screen readers
   - Keyboard navigation support
   - High contrast text
   - Focus states for all interactive elements

## File Structure

```
/
├── client/
│   └── src/
│       ├── components/
│       │   ├── ui/           # Shadcn UI components
│       │   ├── Flashcard.tsx # Main flashcard component with 3D flip
│       │   ├── Header.tsx    # Navigation header
│       │   ├── Footer.tsx    # Attribution footer
│       │   ├── StudyControls.tsx # Bottom navigation for study modes
│       │   ├── CardGrid.tsx  # Grid view for browse page
│       │   ├── FilterPanel.tsx # Filtering controls
│       │   └── ThemeToggle.tsx # Dark mode toggle
│       ├── contexts/
│       │   ├── ThemeContext.tsx    # Theme management
│       │   └── ProgressContext.tsx # User progress tracking
│       ├── pages/
│       │   ├── study.tsx    # Main study page with three modes
│       │   ├── browse.tsx   # Library/browse page
│       │   ├── progress.tsx # Progress dashboard
│       │   └── not-found.tsx
│       ├── App.tsx          # Main app with routing
│       └── index.css        # Tailwind config and custom styles
├── server/
│   ├── routes.ts            # API endpoints
│   ├── storage.ts           # In-memory storage interface
│   └── index.ts             # Express server
├── shared/
│   └── schema.ts            # Shared TypeScript types and Zod schemas
├── design_guidelines.md     # Comprehensive design specifications
└── replit.md               # This file

```

## Data Models

### FlashcardItem
```typescript
{
  id: string;
  fullIdentifier: string;      // e.g., "GA3-001"
  title: string;
  description?: string;
  language?: string;
  collector?: string;
  contentLanguages?: string[];
  subjectLanguages?: string[];
  region?: string;
  audioFiles?: { url, filename, mimeType }[];
  frontText: string;           // Displayed on card front
  backText: string;            // Displayed on card back
}
```

### UserProgress
```typescript
{
  studiedCards: string[];      // Array of card IDs
  starredCards: string[];      // Favorited cards
  cardStats: {
    [cardId]: {
      timesStudied: number;
      lastStudied: string;     // ISO date
      confidence: number;      // 0-5 scale
    }
  };
  totalCardsStudied: number;
  studyStreak: number;
  lastStudyDate?: string;
}
```

## API Integration

### PARADISEC GraphQL Endpoint
- **URL**: https://catalog.paradisec.org.au/graphql
- **Query**: Fetch items from GA3 collection
- **Response**: Collection metadata and item details

### Internal API Routes
- `GET /api/collection/items` - Fetch all flashcards
- `GET /api/collection/item/:id` - Fetch single card
- Additional endpoints for metadata and filtering

## User Preferences

### Local Storage Keys
- `theme` - Current theme (light/dark)
- `user-progress` - Complete progress data
- `selected-card-id` - Last viewed card for navigation

## Keyboard Shortcuts

- **Space** - Flip current card
- **←** - Previous card
- **→** - Next card

## Development Workflow

### Running the Application
```bash
npm run dev
```
This starts both the Express backend and Vite frontend on port 5000.

### Key Dependencies
- React Query for server state management
- Wouter for client-side routing
- Local storage for persistence
- PARADISEC GraphQL API for data

## Recent Changes

### 2025-01-09 - Initial Frontend Implementation
- Created all data schemas and TypeScript interfaces
- Configured design tokens (Inter font, blue primary color)
- Built complete component library:
  - Flashcard with 3D flip animation
  - Header with navigation and search
  - Study controls with progress tracking
  - Card grid for browse view
  - Filter panel with multiple options
  - Footer with PARADISEC attribution
- Implemented all three pages (Study, Browse, Progress)
- Added theme and progress context providers
- Wired up App.tsx with routing
- Added dark mode support
- Implemented keyboard shortcuts
- Made fully responsive design

## Next Steps

### Task 2: Backend Implementation
- Implement PARADISEC GraphQL integration
- Create API endpoints for data fetching
- Add response caching mechanism
- Implement data transformation layer
- Set up error handling and validation

### Task 3: Integration & Testing
- Connect frontend to backend APIs
- Add loading and error states
- Test all study modes
- Verify audio playback
- Test keyboard shortcuts
- Final UX polish and animations

### Future Enhancements (Post-MVP)
- Spaced repetition algorithm (SM-2)
- User accounts with cloud sync
- Daily goals and study streaks
- Statistics dashboard with charts
- Offline mode with service workers
- Export/import progress data
- Custom card deck creation
- Print flashcards feature

## Attribution

All linguistic materials are sourced from the PARADISEC GA3 collection and are © their respective collectors and communities. This application is built for educational purposes to make endangered language materials more accessible for learning.

**PARADISEC**: Pacific and Regional Archive for Digital Sources in Endangered Cultures  
**Website**: https://www.paradisec.org.au  
**Catalog**: https://catalog.paradisec.org.au  
**API Documentation**: https://catalog.paradisec.org.au/apidoc
