# LyricSync

A browser-based tool to visualize and preview song lyrics synchronized with an audio file using LRC timestamps.

## Features

- 🎵 **Audio & Lyrics Upload** - Drag-and-drop support for audio files and LRC lyrics files
- 🎬 **Real-time Synchronization** - Lyrics scroll automatically and highlight in sync with playback
- ⏱️ **Sync Adjustment** - Fine-tune lyrics timing with +/- 0.1s controls
- 🎚️ **Playback Controls** - Play, pause, seek, skip forward/backward (5s jumps)
- 🔊 **Volume Control** - Adjust audio volume with visual feedback
- ⌨️ **Keyboard Shortcuts** - Space (play/pause), Arrow Left/Right (skip)
- 💎 **Beautiful UI** - Modern dark theme with smooth animations and gradient text effects

## Tech Stack

- **Frontend Framework**: React 19
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + custom CSS
- **Icons**: lucide-react
- **Package Manager**: npm

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd lyricsync
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

## Development

Start the development server on `http://localhost:3000`:

```bash
npm run dev
```

## Build

Build the project for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```
lyricsync/
├── components/
│   ├── FileUpload.tsx       # File upload interface with drag-and-drop
│   ├── PlayerControls.tsx   # Playback controls and progress bar
│   └── LyricsDisplay.tsx    # Lyrics rendering and scroll sync
├── utils/
│   └── parser.ts            # LRC file parser and time formatter
├── types.ts                 # TypeScript type definitions
├── App.tsx                  # Main app component
├── index.tsx                # React entry point
├── index.html               # HTML template
├── vite.config.ts           # Vite configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies and scripts
```

## How to Use

1. **Upload Files**
   - Drag and drop (or click to select) an audio file (MP3, WAV, etc.)
   - Drag and drop (or click to select) a lyrics file (.lrc format)
   - Click "Launch Player" to start

2. **Control Playback**
   - Click the play button or press **Space** to play/pause
   - Use **Arrow Left/Right** to skip backward/forward by 5 seconds
   - Click on the progress bar to seek to a specific time
   - Adjust volume with the slider

3. **Sync Lyrics**
   - If lyrics are out of sync, use the **Sync** controls to adjust timing
   - Click **-** to delay lyrics (negative offset)
   - Click **+** to advance lyrics (positive offset)
   - Each click adjusts by 0.1 seconds

4. **Upload New Song**
   - Click "New Song" to return to the upload screen

## LRC File Format

LRC files contain timestamped lyrics in the following format:

```
[00:12.34]First line of lyrics
[00:17.20]Second line of lyrics
[00:25.50]Third line of lyrics
```

Timestamps are in `[MM:SS.MS]` or `[MM:SS]` format.

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## License

This project is open source and available under the MIT License.

---

Made with ❤️ by Yasir Abbas