# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- `npm run dev` - Start development server with Vite
- `npm run build` - Build for production (runs TypeScript compilation then Vite build)
- `npm run lint` - Run ESLint for code quality checks
- `npm run preview` - Preview production build locally

## Architecture Overview

This is a React 19 + TypeScript + Vite frontend application using TailwindCSS for styling. The project follows a component-based architecture with a clear separation of concerns.

### Core Layout System

The application uses a sophisticated layout system located in `src/components/layouts/CoreLayouts/`:

- **BaseLayout** (`BaseLayout.tsx`): Full-featured layout with header, left/right sidebars, main content, and footer. Uses a 1:6:1 ratio for content distribution with slot-based architecture.
- **FocusLayout** (`FocusLayout.tsx`): Simplified layout without sidebars for focused content experiences.
- **CenterLayout** (`CenterLayout.tsx`): Three-column layout (left:center:right slots) with 1:2:1 ratio distribution.

All layouts support slot-based composition, allowing flexible content injection through props like `headerLeft`, `headerCenter`, `headerRight`, `leftSidebar`, `rightSidebar`, and `footerItems`.

### Component Structure

- **Atomic Design Pattern**: Components are organized as atoms, molecules, and organisms
- **CSS Modules**: All layouts use CSS modules for scoped styling (`.module.css` files)
- **TypeScript**: Strict typing with proper prop interfaces for all components
- **React Router**: Client-side routing configured in `App.tsx`

### Key Directories

- `src/components/layouts/CoreLayouts/` - Reusable layout components
- `src/components/atoms/` - Basic UI building blocks
- `src/components/molecules/` - Composite components
- `src/components/modals/` - Modal components with CSS modules
- `src/pages/` - Page components organized by feature
- `src/types/` - TypeScript type definitions
- `src/styles/` - Feature-specific styling

### Current Features

- User Management system (components and pages in development)
- Test pages demonstrating different layout patterns
- Modal system with reusable Modal component
- Responsive design with TailwindCSS

## Development Notes

- The project uses React 19's latest features
- ESLint is configured with TypeScript, React Hooks, and React Refresh rules
- Vite provides fast development server and optimized builds
- TailwindCSS v4 is configured via Vite plugin
- All components should follow the established slot-based pattern for layouts