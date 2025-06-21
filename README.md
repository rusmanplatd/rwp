# RWP (React Web Portfolio)

A modern, responsive portfolio website built with React, TypeScript, and Vite. This project showcases a developer's skills, experience, and projects with a clean, professional design.

## Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Dark/Light Mode**: Theme toggle with system preference detection
- **Internationalization (i18n)**: Multi-language support with English and Indonesian
- **Modern UI Components**: Built with Radix UI and styled with Tailwind CSS
- **Type Safety**: Fully typed with TypeScript
- **Fast Development**: Powered by Vite for quick development and optimized builds
- **Progressive Web App (PWA)**: Offline support and installable experience
- **Firebase Analytics**: Track user interactions with offline support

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
- Firebase Analytics
- PWA Support (via vite-plugin-pwa)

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
│   ├── icons/           # PWA icons
│   ├── manifest.json    # PWA manifest
│   └── sw.js            # Custom service worker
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
│   │   └── firebase.ts  # Firebase configuration
│   ├── locales/         # Translation files
│   └── utils/           # Utility functions
│       └── offline-analytics.ts # Offline analytics support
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

## Progressive Web App (PWA)

This project is configured as a Progressive Web App (PWA), providing:

- **Offline Support**: Core functionality works without an internet connection
- **Installable**: Can be installed on mobile and desktop devices
- **Fast Loading**: Caches assets for improved performance
- **Update Notifications**: Notifies users when a new version is available

### PWA Configuration

The PWA is configured using the `vite-plugin-pwa` plugin in `vite.config.ts`. Key features:

- **Service Worker**: Custom service worker with offline analytics support
- **Manifest**: Web app manifest in `public/manifest.json`
- **Icons**: PWA icons in various sizes for different devices
- **Offline Analytics**: Stores analytics events when offline and sends them when back online

## Firebase Analytics

The project includes Firebase Analytics integration for tracking user interactions:

- **Event Tracking**: Track custom events throughout the application
- **Offline Support**: Analytics events are stored locally when offline
- **Automatic Tracking**: Basic events like page views are tracked automatically
- **Performance Monitoring**: Track web vitals and performance metrics
- **Error Tracking**: Automatically track errors and exceptions
- **User Engagement**: Track scroll depth, time spent, and interactions

### Firebase Setup

To configure Firebase Analytics:

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Get your Firebase configuration from Project Settings
3. Update the configuration in `src/lib/firebase.ts`

### Analytics Architecture

The analytics system is built with several layers:

1. **Core Analytics Layer** (`src/lib/analytics.ts`): Defines standardized events and tracking functions
2. **Firebase Integration** (`src/lib/firebase.ts`): Connects to Firebase Analytics backend
3. **React Hooks** (`src/hooks/useAnalytics.ts`, `src/hooks/useAnalyticsForm.ts`): Provides React components with tracking capabilities
4. **Context Provider** (`src/lib/analytics-context.tsx`): Makes analytics available throughout the app
5. **Performance Tracking** (`src/components/analytics/PerformanceTracker.tsx`): Monitors web vitals and performance
6. **Error Boundary** (`src/components/ErrorBoundary.tsx`): Captures and tracks React errors
7. **API Analytics** (`src/utils/api-analytics.ts`): Tracks API requests and responses

### Using Analytics in Components

#### Basic Event Tracking

```typescript
import { useAnalyticsContext } from '../lib/analytics-context';

function MyComponent() {
  const { trackButtonClick } = useAnalyticsContext();
  
  const handleClick = () => {
    trackButtonClick('signup_button', { user_type: 'new' });
    // Handle the click...
  };
  
  return <button onClick={handleClick}>Sign Up</button>;
}
```

#### Page View and Interaction Tracking

```typescript
import { useAnalytics } from '../hooks/useAnalytics';

function BlogPostPage() {
  const { trackContentView } = useAnalytics('blog_post_page');
  
  useEffect(() => {
    trackContentView('blog_post', postId, postTitle);
  }, [postId]);
  
  // Component implementation...
}
```

#### Form Tracking

```typescript
import { useAnalyticsForm } from '../hooks/useAnalyticsForm';

function ContactForm() {
  const { startSubmission, trackSuccess, trackFailure, trackFieldError } = 
    useAnalyticsForm({ formName: 'contact_form' });
  
  const handleSubmit = async (data) => {
    startSubmission();
    try {
      await submitForm(data);
      trackSuccess({ form_fields: Object.keys(data).length });
    } catch (error) {
      trackFailure(error.message);
    }
  };
  
  // Form implementation...
}
```

#### API Request Tracking

```typescript
import { trackingFetch } from '../utils/api-analytics';

async function fetchData() {
  try {
    // This will automatically track API performance and errors
    const response = await trackingFetch('/api/data');
    return await response.json();
  } catch (error) {
    console.error('Failed to fetch data:', error);
    throw error;
  }
}
```

### Tracked Events

The analytics system tracks the following event categories:

1. **Navigation Events**: Page views, link clicks, menu interactions
2. **Engagement Events**: Content views, scroll depth, time spent, button clicks
3. **Conversion Events**: Form submissions, contact requests, project views
4. **Error Events**: Application errors, form errors, API errors
5. **Performance Events**: Page load time, API response time, web vitals
6. **User Events**: Theme changes, language changes, preference settings

### Offline Support

Analytics events are stored locally when the user is offline and sent when connectivity is restored:

- Uses IndexedDB for persistent storage
- Automatically retries failed analytics events
- Preserves event timestamps for accurate reporting
