# Frontend Structure & Architecture

## Directory Tree Structure

```
apps/frontend/
│
├── public/                    # Static assets
│
├── src/
│   ├── assets/
│   │   ├── images/           # SVG images & static images
│   │   │   ├── undraw_authentication_1evl.svg
│   │   │   ├── undraw_no-data_ig65.svg
│   │   │   └── undraw_page-not-found_6wni.svg
│   │   └── styles/
│   │       └── global.css     # Global styles & CSS variables (Design System)
│   │
│   ├── components/            # Reusable React components
│   │   ├── common/           # Shared UI components
│   │   │   ├── Avatar.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── EmptyState.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── ProtectedRoute.tsx
│   │   │   ├── Skeleton.tsx
│   │   │   └── Toast.tsx
│   │   │
│   │   ├── layout/           # Layout components
│   │   │   ├── DashboardLayout.tsx
│   │   │   ├── Header.tsx
│   │   │   └── Sidebar.tsx
│   │   │
│   │   ├── subjects/         # Subject-specific components
│   │   │   ├── SubjectCard.tsx
│   │   │   ├── SubjectForm.tsx
│   │   │   └── SubjectList.tsx
│   │   │
│   │   ├── chapters/         # Chapter-specific components
│   │   │   ├── ChapterCard.tsx
│   │   │   ├── ChapterList.tsx
│   │   │   └── ChapterView.tsx
│   │   │
│   │   ├── questions/        # Question-specific components
│   │   │   ├── QuestionCard.tsx
│   │   │   ├── QuestionForm.tsx
│   │   │   └── QuestionList.tsx
│   │   │
│   │   ├── quizzes/          # Quiz-specific components
│   │   │   ├── QuizCard.tsx
│   │   │   ├── QuizForm.tsx
│   │   │   ├── QuizView.tsx
│   │   │   └── QuizResults.tsx
│   │   │
│   │   └── courses/          # Course-specific components
│   │       ├── CourseCard.tsx
│   │       ├── CourseForm.tsx
│   │       └── CourseList.tsx
│   │
│   ├── context/              # React Context providers
│   │   ├── AuthContext.tsx   # Authentication state management
│   │   └── ToastContext.tsx  # Toast notifications state
│   │
│   ├── hooks/                # Custom React hooks
│   │   ├── useAuth.ts        # Authentication logic
│   │   ├── useSubjects.ts    # Subject data management
│   │   ├── useChapters.ts   # Chapter data management
│   │   ├── useQuestions.ts  # Question data management
│   │   ├── useQuizzes.ts    # Quiz data management
│   │   ├── useCourses.ts    # Course data management
│   │   └── useToast.ts       # Toast notification logic
│   │
│   ├── pages/                # Page-level components (routes)
│   │   ├── auth/             # Authentication pages (shared)
│   │   │   ├── Login.tsx
│   │   │   └── Register.tsx
│   │   │
│   │   ├── student/          # Student-specific pages
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Subjects.tsx
│   │   │   ├── SubjectDetail.tsx
│   │   │   ├── ChapterDetail.tsx
│   │   │   ├── QuizCreate.tsx
│   │   │   ├── QuizView.tsx
│   │   │   ├── QuizResults.tsx
│   │   │   ├── Results.tsx
│   │   │   ├── ResultDetail.tsx
│   │   │   ├── Centers.tsx
│   │   │   ├── CenterDetail.tsx
│   │   │   ├── Courses.tsx
│   │   │   └── CourseDetail.tsx
│   │   │
│   │   ├── admin/            # Admin-specific pages
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Subjects.tsx
│   │   │   ├── SubjectDetail.tsx
│   │   │   ├── AddSubject.tsx
│   │   │   ├── EditSubject.tsx
│   │   │   ├── Chapters.tsx
│   │   │   ├── ChapterDetail.tsx
│   │   │   ├── AddChapter.tsx
│   │   │   ├── EditChapter.tsx
│   │   │   ├── Questions.tsx
│   │   │   ├── QuestionDetail.tsx
│   │   │   ├── AddQuestion.tsx
│   │   │   ├── EditQuestion.tsx
│   │   │   ├── Students.tsx
│   │   │   ├── StudentDetail.tsx
│   │   │   ├── Centers.tsx
│   │   │   ├── CenterDetail.tsx
│   │   │   ├── CenterRequests.tsx
│   │   │   └── Statistics.tsx
│   │   │
│   │   ├── center/           # Center-specific pages
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Courses.tsx
│   │   │   ├── CourseDetail.tsx
│   │   │   ├── AddCourse.tsx
│   │   │   ├── EditCourse.tsx
│   │   │   └── Profile.tsx
│   │   │
│   │   └── NotFound.tsx      # 404 page
│   │
│   ├── services/             # API service layer
│   │   ├── api.ts            # Axios instance with interceptors
│   │   ├── authService.ts    # Authentication API calls
│   │   ├── subjectService.ts # Subject API calls
│   │   ├── chapterService.ts # Chapter API calls
│   │   ├── questionService.ts # Question API calls
│   │   ├── quizService.ts    # Quiz API calls
│   │   ├── resultService.ts  # Result API calls
│   │   ├── centerService.ts  # Center API calls
│   │   └── courseService.ts  # Course API calls
│   │
│   ├── types/                # TypeScript type definitions
│   │   ├── index.ts          # Main type exports
│   │   ├── auth.types.ts     # Authentication types
│   │   ├── subject.types.ts  # Subject types
│   │   ├── chapter.types.ts # Chapter types
│   │   ├── question.types.ts # Question types
│   │   ├── quiz.types.ts    # Quiz types
│   │   └── course.types.ts  # Course types
│   │
│   ├── utils/                # Utility functions
│   │   ├── helpers.ts        # Helper functions
│   │   ├── validators.ts     # Validation functions
│   │   └── formatters.ts     # Data formatting functions
│   │
│   ├── constants/            # Constants and configuration
│   │   ├── routes.ts         # Route paths
│   │   └── config.ts         # App configuration
│   │
│   ├── App.tsx               # Main app component (routes)
│   └── main.tsx              # Application entry point
│
├── index.html                # HTML template
├── package.json              # Dependencies & scripts
├── tailwind.config.js        # Tailwind CSS configuration
├── postcss.config.js         # PostCSS configuration
├── tsconfig.json             # TypeScript configuration
└── vite.config.ts            # Vite configuration

```

## Architecture Organization

### 1. **Feature-Based Component Organization**
- Components are organized by **feature/domain** (subjects, chapters, questions, quizzes, courses)
- Shared components in `common/` folder
- Layout components separated in `layout/` folder

### 2. **User-Based Page Organization**
- Pages organized by **user role** (student, admin, center)
- Shared authentication pages in `auth/` folder
- Each user type has their own dashboard and feature pages

### 3. **Separation of Concerns**
- **Pages** - Route-level components (top-level views)
- **Components** - Reusable UI components
- **Services** - API communication layer
- **Hooks** - Business logic & data fetching
- **Context** - Global state management
- **Utils** - Pure utility functions
- **Types** - TypeScript type definitions

### 4. **Styling Architecture: Tailwind CSS**
- **Using Tailwind CSS** (not CSS Modules)
- **Utility-first** approach
- **CSS Variables** for design tokens (in `global.css`)
- Component-level Tailwind classes
- No separate CSS files per component

### 5. **TypeScript Architecture**
- All files use **TypeScript** (.ts, .tsx)
- Type definitions in `types/` folder
- Strict type checking enabled
- Type-safe API calls and components

### 6. **State Management**
- **React Context API** for global state (Auth, Toast)
- **Custom Hooks** for feature-specific state (subjects, chapters, etc.)
- **Local state** (useState) for component-level state
- **Zustand** available for complex state (optional)

### 7. **Routing Architecture**
- **React Router v6** with protected routes
- Nested routes with layout wrapper
- Route guards via `ProtectedRoute` component
- User-role-based route protection

---

## Packages & Tools

### Core Dependencies

```bash
npm install react react-dom react-router-dom axios framer-motion lucide-react zustand
```

| Package | Version | Purpose |
|---------|---------|---------|
| **react** | ^18.3.1 | Core React library |
| **react-dom** | ^18.3.1 | React DOM renderer |
| **react-router-dom** | ^6.26.0 | Client-side routing |
| **axios** | ^1.7.7 | HTTP client for API calls |
| **framer-motion** | ^12.23.25 | Animation library |
| **lucide-react** | ^0.555.0 | Icon library |
| **zustand** | ^4.5.5 | State management (optional) |

### Development Dependencies

```bash
npm install -D vite @vitejs/plugin-react eslint typescript @types/react @types/react-dom tailwindcss postcss autoprefixer @typescript-eslint/eslint-plugin @typescript-eslint/parser eslint-plugin-react-hooks eslint-plugin-react-refresh
```

| Package | Version | Purpose |
|---------|---------|---------|
| **vite** | ^5.4.2 | Build tool & dev server |
| **@vitejs/plugin-react** | ^4.3.1 | Vite plugin for React |
| **typescript** | ^5.5.3 | TypeScript compiler |
| **@types/react** | ^18.3.3 | TypeScript types for React |
| **@types/react-dom** | ^18.3.0 | TypeScript types for React DOM |
| **tailwindcss** | ^3.4.14 | Utility-first CSS framework |
| **postcss** | ^8.4.47 | CSS post-processor |
| **autoprefixer** | ^10.4.20 | CSS vendor prefixer |
| **eslint** | ^8.57.0 | Code linting |
| **@typescript-eslint/eslint-plugin** | ^7.18.0 | TypeScript ESLint rules |
| **@typescript-eslint/parser** | ^7.18.0 | TypeScript parser for ESLint |
| **eslint-plugin-react-hooks** | ^4.6.2 | React Hooks linting rules |
| **eslint-plugin-react-refresh** | ^0.4.11 | Fast Refresh support |

---

## Key Architecture Decisions

### ✅ **Tailwind CSS** (Not CSS Modules)
- Utility-first CSS framework
- No separate CSS files per component
- Design system via Tailwind config and CSS variables
- Faster development with utility classes

### ✅ **TypeScript** (Not JavaScript)
- Type safety for all components and functions
- Better IDE support and autocomplete
- Catch errors at compile time
- Better code documentation

### ✅ **Framer Motion** (Not CSS animations)
- Declarative animations
- Smooth transitions and micro-interactions
- Better performance with React
- TypeScript support

### ✅ **Lucide React** (Not Font Awesome/Material Icons)
- Modern, clean SVG icons
- Tree-shakeable (only imports used icons)
- Consistent icon style
- TypeScript support

### ✅ **Axios** (Not Fetch API)
- Request/response interceptors
- Automatic JSON parsing
- Better error handling
- TypeScript support

### ✅ **React Context + Custom Hooks** (Not Redux)
- Simpler state management
- Custom hooks for reusable logic
- Less boilerplate code
- TypeScript support

### ✅ **User-Based Page Organization**
- Clear separation by user role
- Easier to maintain and scale
- Better code organization
- Role-based route protection

---

## Styling Approach

### Design System (Tailwind + CSS Variables)
- Tailwind configuration in `tailwind.config.js`
- CSS variables in `src/assets/styles/global.css`
- Custom color palette and design tokens
- Responsive utilities

### Component Styles
- Use Tailwind utility classes directly in components
- No separate CSS files
- Component-scoped with Tailwind
- Consistent design system

### Example:
```tsx
// Button.tsx
import { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'danger'
}

export const Button = ({ children, variant = 'primary', className, ...props }: ButtonProps) => {
  const baseClasses = 'px-4 py-2 rounded-lg font-medium transition-colors'
  const variantClasses = {
    primary: 'bg-blue-500 text-white hover:bg-blue-600',
    secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300',
    danger: 'bg-red-500 text-white hover:bg-red-600',
  }

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${className || ''}`}
      {...props}
    >
      {children}
    </button>
  )
}
```

---

## TypeScript Configuration

### Type Definitions
- All types in `src/types/` folder
- Organized by feature/domain
- Exported from `index.ts`
- Strict type checking enabled

### Example:
```typescript
// types/subject.types.ts
export interface Subject {
  id: number
  name: string
  stream_id: number
  stream?: Stream
  chapters?: Chapter[]
}

// types/index.ts
export * from './subject.types'
export * from './chapter.types'
// ... other types
```

---

## Routing Structure

### Route Organization
```
/                    → Login/Register (auth)
/student/*          → Student routes
  /dashboard         → Student dashboard
  /subjects          → Subject list
  /subjects/:id      → Subject detail
  /chapters/:id      → Chapter detail
  /quizzes/create    → Create quiz
  /quizzes/:id       → Take quiz
  /results           → Results list
  /results/:id       → Result detail
  /centers           → Centers list
  /centers/:id       → Center detail
  /courses           → Courses list
  /courses/:id       → Course detail

/admin/*            → Admin routes
  /dashboard         → Admin dashboard
  /subjects          → Manage subjects
  /chapters          → Manage chapters
  /questions         → Manage questions
  /students          → Manage students
  /centers           → Manage centers
  /statistics        → View statistics

/center/*           → Center routes
  /dashboard         → Center dashboard
  /courses           → Manage courses
  /profile           → Center profile
```

---

## Scripts Available

```json
{
  "dev": "vite",                    // Start dev server
  "build": "tsc && vite build",     // Type check & production build
  "preview": "vite preview",        // Preview production build
  "lint": "eslint . --ext ts,tsx"   // Lint TypeScript code
}
```

