# NoteDB Frontend

Minimalist notes manager built with React, TypeScript, and Tailwind CSS.

## Features

- CRUD operations for notes
- Color-based organization and filtering
- Modern, responsive UI
- Type-safe development with TypeScript

## Tech Stack

- React 19.2.0
- TypeScript 5.6.3
- Vite 5.4.11
- Tailwind CSS 3.4.14
- React Router 7.9.3
- TanStack Query 5.90.2
- Axios 1.12.2
- Zustand 5.0.8

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Environment Setup

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── app/              # Application setup (router, providers)
├── pages/            # Page components
├── domain/           # Business domain modules
├── core/             # Shared components and utilities
│   ├── components/   # Reusable UI components
│   ├── lib/          # Library configurations
│   ├── utils/        # Utility functions
│   └── types/        # Global TypeScript types
└── assets/           # Static assets (styles, images)
```

## API Configuration

The frontend connects to the backend API at:
- Development: `http://localhost:3000/api/v1/internal`
- Configure via `VITE_API_URL` in `.env`

## License

MIT