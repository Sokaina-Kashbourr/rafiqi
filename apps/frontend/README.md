# Rafiq Platform - Frontend

React + TypeScript + Vite frontend application for the Rafiq Platform.

## 🚀 Quick Start

### Prerequisites

- Node.js 18.x or higher
- npm 9.x or higher

### Installation

Dependencies are already installed. If you need to reinstall:

```bash
npm install
```

### Environment Setup

Copy the example environment file (if not exists):

```bash
cp .env.example .env
```

Update `.env` with your configuration:

```env
VITE_API_URL=http://localhost:8000/api
VITE_APP_NAME=Rafiq Platform
VITE_APP_ENV=development
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
apps/frontend/
├── src/
│   ├── components/      # Reusable components
│   ├── pages/           # Page components
│   ├── hooks/           # Custom React hooks
│   ├── services/        # API services
│   ├── utils/           # Utility functions
│   ├── types/           # TypeScript type definitions
│   ├── store/           # State management (Zustand)
│   ├── App.tsx          # Main App component
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles
├── public/              # Static assets
├── .env                 # Environment variables
├── tsconfig.json        # TypeScript configuration
├── vite.config.ts       # Vite configuration
└── package.json
```

## 🛠️ Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Routing
- **Axios** - HTTP client
- **Zustand** - State management

## 📝 TypeScript Configuration

The project uses strict TypeScript configuration with path aliases:

- `@/*` - Points to `src/*`
- `@/components/*` - Components
- `@/pages/*` - Pages
- `@/services/*` - API services
- `@/hooks/*` - Custom hooks
- `@/utils/*` - Utilities
- `@/types/*` - Type definitions
- `@/store/*` - State management

## 🔌 API Integration

### API Service

The API service is configured in `src/services/api.ts`:

```typescript
import api from '@/services/api'

// Example usage
const response = await api.get('/student/subjects')
```

### Authentication Service

Authentication helpers are in `src/services/auth.ts`:

```typescript
import { authService } from '@/services/auth'

// Login
await authService.studentLogin({ username, password })

// Check authentication
if (authService.isAuthenticated()) {
  // User is logged in
}
```

## 🎨 Styling

Currently using basic CSS. You can add:

- **Tailwind CSS** (recommended)
- **Material-UI**
- **Chakra UI**
- **Styled Components**
- **CSS Modules**

## 🧪 Testing

```bash
npm test
```

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔐 Authentication Flow

1. User logs in via `authService.studentLogin()`
2. Token is stored in `localStorage`
3. Token is automatically added to API requests via interceptor
4. On 401 errors, user is redirected to login

## 📚 Type Definitions

All TypeScript types are defined in `src/types/index.ts`:

- `User`, `Student`, `Stream`
- `Subject`, `Chapter`, `Question`
- `Quiz`, `Result`, `ResultDetail`
- `Center`, `Course`
- API response types

## 🌐 Environment Variables

- `VITE_API_URL` - Backend API URL (default: http://localhost:8000/api)
- `VITE_APP_NAME` - Application name
- `VITE_APP_ENV` - Environment (development/production)

## 🚀 Next Steps

1. Set up routing with React Router
2. Create authentication pages (Login, Register)
3. Build dashboard components
4. Implement subject/chapter browsing
5. Create quiz interface
6. Add result viewing
7. Style with Tailwind CSS or your preferred framework

## 📖 Resources

- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org)
- [Vite Documentation](https://vitejs.dev)
- [React Router](https://reactrouter.com)
- [Zustand](https://zustand-demo.pmnd.rs)
