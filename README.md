# RWP (React Web Portfolio)

A modern, responsive portfolio website built with React, TypeScript, and Vite. This project showcases a developer's skills, experience, and projects with a clean, professional design.

## Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Dark/Light Mode**: Theme toggle with system preference detection
- **Internationalization (i18n)**: Multi-language support with English and Indonesian
- **Modern UI Components**: Built with Radix UI and styled with Tailwind CSS
- **Type Safety**: Fully typed with TypeScript
- **Fast Development**: Powered by Vite for quick development and optimized builds

## Tech Stack

### Frontend
- React 19
- TypeScript
- Vite
- Tailwind CSS
- Radix UI Components
- i18next (Internationalization)
- Lucide React (Icons)
- React Hook Form
- Zod (Form Validation)

### Backend (Go)
- The server directory contains a Go backend structure (in development)
- Organized with a clean architecture approach

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/yourusername/rwp.git
   cd rwp
   ```

2. Install dependencies
   ```bash
   npm install
   # or
   yarn
   ```

3. Start the development server
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
rwp/
├── public/              # Static assets
├── server/              # Go backend (in development)
│   ├── cmd/             # Entry points
│   ├── design/          # API design
│   ├── gen/             # Generated code
│   ├── internal/        # Internal packages
│   └── migrations/      # Database migrations
├── src/                 # Frontend source code
│   ├── assets/          # Frontend assets
│   ├── components/      # React components
│   │   └── ui/          # Reusable UI components
│   ├── data/            # Data models and mock data
│   ├── hooks/           # Custom React hooks
│   ├── lib/             # Utility functions
│   └── locales/         # Translation files
└── [config files]       # Various configuration files
```

## Internationalization (i18n)

The portfolio supports multiple languages using i18next:

- **Supported Languages**: English (default) and Indonesian
- **Language Detection**: Automatically detects browser language
- **Language Persistence**: Saves language preference to localStorage
- **Adding New Languages**:
  1. Create a new translation file in `src/locales/` (e.g., `fr.json`)
  2. Add the new language to the resources in `src/lib/i18n.ts`
  3. Add a new menu item in the `LanguageSwitcher` component

## Building for Production

```bash
npm run build
# or
yarn build
```

The build artifacts will be stored in the `dist/` directory.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.
