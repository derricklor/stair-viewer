# Stair Viewer

A 3D browser application for designing and visualizing staircases. Use the interactive viewport to build stair components (box, riser, tread), adjust dimensions in real-time, and save templates for reuse.

## What It Does

- Add stair components: box, riser, tread
- Adjust width, height, depth of each component
- Visualize in 3D with orbit controls (mouse drag to rotate, scroll to zoom)
- Save staircase configurations as templates
- Load saved templates to start new designs
- **Lighting controls**: Adjust ambient, directional, and point light intensity, position, and color

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5174 in your browser.

## Files

```src/
├── components/
│   ├── Box.jsx          # 3D box mesh component
│   ├── BoxDimensions.jsx # Dimension editing component
│   ├── Icon.jsx         # Custom SVG icons (replaces lucide-react)
│   ├── LeftPanel.jsx    # Component picker (box, riser, tread)
│   ├── LayersPanel.jsx  # Object list with dimension editing
│   ├── LightingPanel.jsx # Lighting controls (ambient, directional, point)
│   ├── RightPanel.jsx   # Properties inspector
│   ├── Scene.jsx        # Three.js canvas with orbit controls
│   └── OrbitControlsPanel.jsx # WASD orbit controls
├── App.jsx              # Application state and template management
├── index.css            # Tailwind + custom styles
└── main.jsx             # React entry point
```

## How to Run

### Prerequisites
- Node.js 20.19+ or 22.12+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/derricklor/stair-viewer
cd stair-viewer
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or next available port).

### Build for Production

```bash
npm run build
```

The production build will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Box.jsx          # 3D box component
│   ├── Icon.jsx         # Custom SVG icons
│   ├── LeftPanel.jsx    # Component library panel
│   ├── LayersPanel.jsx  # Layer management panel
│   ├── RightPanel.jsx   # Properties editor panel
│   └── Scene.jsx        # Main 3D scene
├── assets/              # Static assets
├── App.jsx              # Main application component
├── index.css            # Global styles
└── main.jsx             # Entry point
```

## Project Status

- **Lighting Panel**: ✅ Complete - Ambient, directional, and point light controls with intensity, position, and color adjustments
- **Component System**: ✅ Complete - Box, riser, and tread components with offset stacking
- **Layer Management**: ✅ Complete - Object list with visibility, lock, and dimension editing
- **Template System**: ✅ Complete - Save/load staircase configurations to localStorage
- **3D Viewport**: ✅ Complete - Orbit controls, WASD navigation, auto-rotation
- **UI Panels**: ✅ Complete - Left, Layers, Right panels with consistent styling

## Technologies

## Technologies

- **React.js** - Component-based UI framework
- **Three.js** - 3D rendering and scene management
- **TailwindCSS** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server

## License
ALL RIGHTS RESERVED
