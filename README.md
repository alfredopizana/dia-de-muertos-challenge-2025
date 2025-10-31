# Día de Muertos Interactive App

A web-based application that allows users to honor and remember their deceased loved ones through two interconnected features: an Altar Builder Simulator and a Memories Tree.

## Features

- **Altar Builder**: Interactive digital tool for creating virtual Día de Muertos altars
- **Memories Tree**: Social feature displaying family genealogy with photos and memories  
- **Timeline View**: Chronological display of memories and events
- **Responsive Design**: Works on mobile, tablet, and desktop devices

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS
- **Drag & Drop**: React DnD
- **Routing**: React Router DOM

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

Build for production:
```bash
npm run build
```

### Lint

Run ESLint:
```bash
npm run lint
```

## Project Structure

```
src/
├── components/          # React components
│   ├── AltarBuilder/   # Altar building functionality
│   ├── MemoriesTree/   # Family tree and memories
│   ├── Timeline/       # Timeline view
│   └── Navigation/     # App navigation
├── store/              # Redux store and slices
│   └── slices/         # Redux slices
├── types/              # TypeScript type definitions
├── services/           # Business logic and utilities
├── hooks/              # Custom React hooks
└── assets/             # Static assets
```

## Cultural Context

This app is designed to honor the Mexican tradition of Día de Muertos (Day of the Dead), a celebration of life and remembrance of deceased loved ones. The design and functionality respect the cultural significance of this important tradition.

## Development Status

This project is currently in development. The basic project structure and routing have been set up. Individual features will be implemented in subsequent development phases.