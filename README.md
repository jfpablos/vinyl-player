# 🎵 Vinyl Turntable Player

A beautiful, interactive music player with an animated vintage turntable interface built with React, TypeScript, and Framer Motion.

![React](https://img.shields.io/badge/React-18.3-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue) ![Framer Motion](https://img.shields.io/badge/Framer%20Motion-11.11-pink) ![Vite](https://img.shields.io/badge/Vite-7.3-purple)

## ✨ Features

### 🎨 Visual Design
- **Vintage Turntable Interface**: Realistic wood-grain base with metallic accents
- **Animated Vinyl Record**: Smooth rotation synchronized with playback state
- **Animated Tone Arm**: Spring-based physics for natural movement
- **Responsive Design**: Adapts beautifully to desktop, tablet, and mobile devices

### 🎛️ Playback Controls
- **Play/Pause Button**: Large, accessible control with visual feedback
- **Progress Bar**: Interactive seek functionality with hover tooltips
- **Volume Control**: Slider with mute/unmute toggle
- **Track Navigation**: Previous/Next track buttons
- **Time Display**: Current time and total duration

### 📂 Playlist Management
- **Drag-and-Drop Upload**: Intuitive file upload with visual feedback
- **Multiple File Support**: Add multiple audio files at once
- **Format Support**: MP3, WAV, OGG, AAC, and more
- **Track Information**: Display title and duration
- **Remove Tracks**: Delete individual songs from playlist
- **Visual Indicators**: Animated equalizer for currently playing track

### ⚡ User Experience
- **Auto-play Next**: Automatically plays next track when current one ends
- **Keyboard Shortcuts**: Press Space to play/pause
- **Error Handling**: Clear error messages with auto-dismiss
- **Loading States**: Visual feedback during file processing
- **Now Playing Display**: Prominent display of current track

### ♿ Accessibility
- **Keyboard Navigation**: Full keyboard support for all controls
- **Screen Reader Support**: ARIA labels and roles
- **Focus Indicators**: Clear visual focus states
- **Semantic HTML**: Proper heading hierarchy and landmarks

## 🚀 Getting Started

### Prerequisites
- Node.js 18 or higher
- npm or yarn

### Installation

1. Clone or download the repository

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

## 🎮 Usage

### Adding Music
1. Click the upload area or drag-and-drop audio files
2. Supported formats: MP3, WAV, OGG, AAC, WebM
3. Multiple files can be added at once

### Playing Music
- Click on any track in the playlist to start playing
- Use the play/pause button to control playback
- Click on the progress bar to seek to a specific time
- Use previous/next buttons to navigate tracks
- Press **Space** to toggle play/pause

### Playlist Management
- Click the × button next to any track to remove it
- Tracks will automatically play in order
- Currently playing track is highlighted in green

## 🏗️ Architecture

### Tech Stack
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Framer Motion** - Animations
- **SCSS** - Styling with CSS Modules
- **HTML5 Audio API** - Audio playback

### Project Structure
```
src/
├── components/          # React components
│   ├── Turntable/      # Turntable visual components
│   ├── PlayerControls/ # Playback control components
│   ├── Playlist/       # Playlist and file upload
│   └── TurntablePlayer/# Main player container
├── context/            # React Context for state management
├── hooks/              # Custom React hooks
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
└── styles/             # Global styles and variables
```

### State Management
Uses React Context API with useReducer for predictable state updates:
- Audio playback state (playing, paused, current time, etc.)
- Playlist management
- Volume control
- Error handling

## 🎨 Customization

### Colors
Edit `src/styles/variables.scss` to customize the color scheme:
```scss
$turntable-base: #3E2723;  // Wood color
$vinyl-black: #1A1A1A;     // Vinyl color
$label-red: #D32F2F;       // Label color
$active-green: #4CAF50;    // Active state color
```

### Dimensions
Adjust turntable size in `variables.scss`:
```scss
$turntable-size: 600px;
$vinyl-size: 400px;
```

## 🔮 Future Enhancements

- Drag-and-drop playlist reordering
- Shuffle and repeat modes
- Visual audio equalizer
- Album artwork display on vinyl label
- Multiple turntable themes
- Export/import playlists
- Waveform visualization
- Speed control (33⅓, 45, 78 RPM)
- Scratch effect (drag vinyl to scratch)

## 📝 License

This project is open source and available under the MIT License.

---

Made with ❤️ and 🎵
