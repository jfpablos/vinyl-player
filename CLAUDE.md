# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Vinyl Turntable Player - An interactive music player built with React, TypeScript, and Framer Motion featuring a vintage turntable interface with realistic animations. Users can upload local audio files (MP3, WAV, OGG, AAC) and play them through an animated vinyl record interface.

## Development Commands

```bash
# Start development server (usually runs on http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## Architecture & State Management

### Core State Flow (Context + Reducer Pattern)

The application uses **React Context API with useReducer** for centralized state management. This is critical to understand:

**Entry Point**: `AudioContext` (src/context/AudioContext.tsx)
- Wraps the entire app in `App.tsx` via `<AudioProvider>`
- Provides global audio state and action creators to all components
- Exposes `useAudioContext()` hook for consuming state

**State Shape**: `AudioState` (src/types/audio.types.ts)
```typescript
{
  isPlaying: boolean           // Current playback state
  currentTime: number          // Playback position in seconds
  duration: number             // Track duration
  volume: number               // 0-100
  playlist: Track[]            // Array of uploaded audio tracks
  currentTrackIndex: number    // Index of playing track (-1 if none)
  isLoading: boolean          // File processing state
  error: string | null        // Error messages
}
```

**State Updates**: `AudioReducer` (src/context/AudioReducer.ts)
- 13 action types for all state mutations
- Pure reducer function - never mutate state directly
- Important actions: `ADD_TRACKS`, `REMOVE_TRACK`, `NEXT_TRACK`, `PREVIOUS_TRACK`, `SET_CURRENT_TRACK`

### Audio Playback Architecture

**Critical Hook**: `useAudioPlayer` (src/hooks/useAudioPlayer.ts)
- Creates and manages a **single** HTMLAudioElement instance via useRef
- Synchronizes native audio element with React state through multiple useEffect hooks
- Event listener setup: `timeupdate`, `ended`, `loadedmetadata`, `error`, etc.
- Auto-plays next track when current track ends
- Handles keyboard shortcuts (Space for play/pause)

**Audio File Management**:
- Files uploaded via FileUploader create **Object URLs** (`URL.createObjectURL()`)
- Track metadata extracted asynchronously in `extractAudioMetadata()` (src/utils/fileUtils.ts)
- **Memory management**: Object URLs must be revoked when tracks are removed
- Object URLs stored in Track.url property, tied to Track lifecycle

### Animation Architecture (Framer Motion)

**VinylRecord Animation** (src/components/Turntable/VinylRecord.tsx):
```typescript
<motion.div
  animate={{ rotate: isPlaying ? 360 : 0 }}
  transition={{
    rotate: {
      repeat: isPlaying ? Infinity : 0,
      duration: 2,
      ease: 'linear',
    },
  }}
>
```
- Continuous rotation when playing, stops when paused
- Synced directly with `isPlaying` state from AudioContext

**ToneArm Animation** (src/components/Turntable/ToneArm.tsx):
```typescript
<motion.div
  animate={{ rotate: isPlaying ? -25 : 0 }}
  transition={{
    type: 'spring',
    stiffness: 100,
    damping: 15,
    mass: 0.5,
  }}
>
```
- Spring physics for realistic movement
- Transform origin set to pivot point (top right)
- Rotates -25° over vinyl when playing, returns to rest when stopped

### Component Hierarchy & Data Flow

```
App (AudioProvider wrapper)
└── TurntablePlayer (calls useAudioPlayer hook)
    ├── Turntable
    │   ├── TurntableBase (static visual)
    │   ├── VinylRecord (animated, reads isPlaying from context)
    │   └── ToneArm (animated, reads isPlaying from context)
    ├── NowPlaying (reads current track from context)
    ├── PlayerControls
    │   ├── PlayPauseButton (dispatches TOGGLE_PLAY)
    │   ├── ProgressBar (reads currentTime, dispatches SET_CURRENT_TIME)
    │   ├── VolumeControl (reads volume, dispatches SET_VOLUME)
    │   └── TimeDisplay (reads currentTime & duration)
    └── Playlist
        ├── FileUploader (calls useFileUpload hook, dispatches ADD_TRACKS)
        └── PlaylistItem[] (dispatches SET_CURRENT_TRACK, REMOVE_TRACK)
```

**Data flows DOWN** via context, **actions flow UP** via dispatch.

## TypeScript Configuration

**Important**: `verbatimModuleSyntax: true` is enabled in tsconfig.app.json

This means:
- **Type imports MUST use `import type { ... }`**
- Value imports use regular `import { ... }`
- Mixing types and values in same import statement will cause errors

Example:
```typescript
// ✅ Correct
import { useState } from 'react';
import type { ChangeEvent } from 'react';

// ❌ Wrong - will fail compilation
import { useState, ChangeEvent } from 'react';
```

## Styling Architecture (SCSS Modules)

- All components use CSS Modules (`.module.scss`)
- Global variables in `src/styles/variables.scss`
- Theme colors: `$turntable-base`, `$vinyl-black`, `$label-red`, `$active-green`
- Breakpoints: `$breakpoint-mobile` (768px), `$breakpoint-tablet` (1024px)
- **Note**: SASS @import is deprecated but currently used throughout codebase

## File Upload & Metadata Extraction

**FileUploader** (src/components/Playlist/FileUploader.tsx):
- Supports drag-and-drop and click-to-browse
- Validates file types via `validateAudioFiles()`
- Processes files asynchronously via `useFileUpload` hook

**Metadata Extraction** (src/utils/fileUtils.ts):
- Creates temporary Audio element to load file
- Waits for `loadedmetadata` event
- Extracts: title (from filename), duration, creates Object URL
- 10-second timeout to prevent hanging
- Generates UUID for each track

## Key Constraints & Behaviors

1. **Object URL Cleanup**: When removing tracks from playlist, their Object URLs must be revoked to prevent memory leaks
2. **Auto-play Next**: When a track ends, `handleEnded` in useAudioPlayer automatically calls `nextTrack()`
3. **Seek Debouncing**: ProgressBar only updates audio.currentTime if difference > 0.5s to avoid feedback loops
4. **Previous Track Logic**: If >3 seconds into track, restarts current track; otherwise goes to previous
5. **Volume Range**: Clamped between 0-100 in reducer, converted to 0-1 for HTMLAudioElement
6. **Keyboard Shortcuts**: Space key blocked when focus is in input/textarea elements

## Testing Audio in Development

The app requires actual audio files to test. Supported formats:
- MP3, WAV, OGG, AAC, WebM
- No streaming URLs - only local file uploads
- File validation checks both MIME type and extension

## Common Pitfalls

1. **Don't dispatch actions directly in components** - use the action creators from `useAudioContext()`
2. **Don't mutate state** - AudioReducer must return new state objects
3. **Don't forget type imports** - TypeScript will fail compilation if types are imported as values
4. **Animation performance** - VinylRecord and ToneArm use `will-change: transform` for optimization
5. **Audio element lifecycle** - The audio element is created once in useAudioPlayer and persists for app lifetime

## Accessibility Requirements

- All interactive controls must have `aria-label` attributes
- Keyboard navigation support (Tab, Space, Enter)
- Focus indicators via `:focus-visible` pseudo-class
- Screen reader announcements via `role` and `aria-live` attributes
