# Rafiq Platform - Complete Code Explanation

> **Graduation Project Documentation**  
> This document provides a comprehensive explanation of the codebase architecture, file structure, and how all components work together.

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Architecture Overview](#architecture-overview)
3. [Backend Structure (Laravel)](#backend-structure-laravel)
4. [Frontend Structure (React/TypeScript)](#frontend-structure-reacttypescript)
5. [How Backend and Frontend Connect](#how-backend-and-frontend-connect)
6. [Data Flow Examples](#data-flow-examples)
7. [Key Features Explained](#key-features-explained)
8. [File-by-File Breakdown](#file-by-file-breakdown)
9. [Step-by-Step Walkthrough](#step-by-step-walkthrough)

---

## 🎯 Project Overview

**Rafiq Platform** is an educational platform for Libyan high school students to prepare for final exams. It provides:

- **Two Streams**: Science and Literature
- **Organized Content**: Subjects → Chapters → Past Exam Questions
- **Customized Quizzes**: Students can create quizzes from selected chapters
- **Results Analysis**: Detailed review of quiz performance
- **Educational Centers**: Course listings and information
- **Three User Roles**: Student, Admin, Center

### Tech Stack

- **Backend**: Laravel 12 (PHP 8.2+)
- **Frontend**: React 18 + TypeScript + Vite
- **Database**: MySQL/PostgreSQL
- **Authentication**: Laravel Sanctum
- **Styling**: Tailwind CSS
- **State Management**: React Context API + Custom Hooks

---

## 🏗️ Architecture Overview

The project follows a **monorepo structure** with separate backend and frontend applications:

```
rafiq_platform/
├── apps/
│   ├── backend/          # Laravel API (RESTful)
│   └── frontend/         # React SPA (Single Page Application)
└── packages/             # Shared packages (future use)
```

### Architecture Pattern

- **Backend**: MVC (Model-View-Controller) pattern
- **Frontend**: Component-based architecture with separation of concerns
- **Communication**: RESTful API with JSON responses
- **Authentication**: Token-based (Laravel Sanctum)

---

## 🔧 Backend Structure (Laravel)

### Directory Structure

```
apps/backend/
├── app/
│   ├── Http/
│   │   ├── Controllers/          # Request handlers
│   │   │   ├── Admin/            # Admin-specific controllers
│   │   │   ├── Student/          # Student-specific controllers
│   │   │   └── Center/           # Center-specific controllers
│   │   └── Middleware/           # Request filters
│   ├── Models/                   # Database models (Eloquent ORM)
│   └── Providers/                # Service providers
├── database/
│   ├── migrations/               # Database schema definitions
│   └── seeders/                  # Database seeders
├── routes/
│   └── api.php                   # API route definitions
├── config/                       # Configuration files
└── public/                       # Entry point (index.php)
```

### Key Backend Files Explained

#### 1. **Routes** - [`apps/backend/routes/api.php`](apps/backend/routes/api.php)

**Purpose**: Defines all API endpoints and maps them to controllers.

**How it works**:
- Groups routes by user role (student, admin, center)
- Applies middleware for authentication and authorization
- Uses RESTful conventions

**Example Route Flow**:
```php
// Student route example
Route::middleware(['auth:sanctum', 'student'])->prefix('student')->group(function () {
    Route::post('/quizzes', [QuizController::class, 'store']);
});
```

**Flow**:
1. Request comes to `/api/student/quizzes` (POST)
2. `auth:sanctum` middleware checks for valid token
3. `student` middleware verifies user role
4. `QuizController@store` method handles the request

#### 2. **Models** - [`apps/backend/app/Models/`](apps/backend/app/Models/)

**Purpose**: Represent database tables and define relationships.

**Key Models**:
- **Student** - [`apps/backend/app/Models/Student.php`](apps/backend/app/Models/Student.php)
  - Belongs to `User` and `Stream`
  - Has many `Quiz` and `Result`
  
- **Quiz** - [`apps/backend/app/Models/Quiz.php`](apps/backend/app/Models/Quiz.php)
  - Belongs to `Student`
  - Has many `QuizQuestion` (pivot table)
  - Belongs to many `Question` (through `quiz_questions`)

- **Question** - [`apps/backend/app/Models/Question.php`](apps/backend/app/Models/Question.php)
  - Belongs to `Chapter`
  - Has many `QuizQuestion`

**Relationships Example**:
```php
// In Quiz model
public function questions() {
    return $this->belongsToMany(Question::class, 'quiz_questions', 'quiz_id', 'question_id')
        ->withPivot('order');
}
```

#### 3. **Controllers** - [`apps/backend/app/Http/Controllers/`](apps/backend/app/Http/Controllers/)

**Purpose**: Handle HTTP requests, validate data, interact with models, return JSON responses.

**Example**: [`apps/backend/app/Http/Controllers/Student/QuizController.php`](apps/backend/app/Http/Controllers/Student/QuizController.php)

**Key Methods**:

1. **`store()`** - Create a new quiz
   - Validates request (chapters, numOfQuestions, level)
   - Gets authenticated student ID
   - Queries questions from selected chapters
   - Creates Quiz record
   - Creates QuizQuestion pivot records
   - Returns quiz with questions

2. **`show($id)`** - Get quiz details
   - Validates quiz ownership
   - Checks quiz status (can't access submitted quizzes)
   - Loads questions with options
   - Returns quiz data

3. **`submit()`** - Submit quiz answers
   - Validates answers array
   - Creates Result record
   - Creates ResultDetail for each answer
   - Calculates score
   - Updates quiz status to 'submitted'
   - Returns result with details

4. **`destroy($id)`** - Delete quiz
   - Validates ownership
   - Only allows deletion if status is 'in_progress'
   - Deletes quiz (cascade deletes quiz_questions)

**Controller Flow**:
```
Request → Middleware → Controller Method → Model → Database → Response
```

#### 4. **Middleware** - [`apps/backend/app/Http/Middleware/`](apps/backend/app/Http/Middleware/)

**Purpose**: Filter requests before they reach controllers.

**Key Middleware**:

- **`auth:sanctum`** - Verifies authentication token
- **`AdminMiddleware`** - [`apps/backend/app/Http/Middleware/AdminMiddleware.php`](apps/backend/app/Http/Middleware/AdminMiddleware.php)
  - Checks if user role is 'admin'
  - Returns 401 if not admin

**Middleware Flow**:
```php
public function handle(Request $request, Closure $next): Response {
    if($request->user()->role == 'admin'){
        return $next($request);  // Continue to controller
    }
    return response()->json(['message'=>'you are not a admin'], 401);
}
```

#### 5. **Migrations** - [`apps/backend/database/migrations/`](apps/backend/database/migrations/)

**Purpose**: Define database schema structure.

**Example**: [`apps/backend/database/migrations/2025_12_12_195603_create_quizzes_table.php`](apps/backend/database/migrations/2025_12_12_195603_create_quizzes_table.php)

**Key Tables**:
- `users` - User accounts (students, admins, centers)
- `students` - Student profiles (linked to users)
- `subjects` - Subjects (Science/Literature)
- `chapters` - Chapters under subjects
- `questions` - Past exam questions
- `quizzes` - Quiz instances
- `quiz_questions` - Pivot table (quiz_id, question_id, order)
- `results` - Quiz results
- `result_details` - Individual answer details

---

## ⚛️ Frontend Structure (React/TypeScript)

### Directory Structure

```
apps/frontend/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── common/       # Shared components (Button, Card, etc.)
│   │   ├── layout/       # Layout components (Header, Sidebar)
│   │   ├── subjects/    # Subject-specific components
│   │   ├── chapters/    # Chapter-specific components
│   │   ├── questions/   # Question-specific components
│   │   ├── quizzes/     # Quiz-specific components
│   │   └── courses/     # Course-specific components
│   ├── pages/           # Page-level components (routes)
│   │   ├── auth/        # Login/Register pages
│   │   ├── student/     # Student pages
│   │   ├── admin/       # Admin pages
│   │   └── center/      # Center pages
│   ├── services/        # API service layer
│   ├── hooks/           # Custom React hooks
│   ├── context/         # React Context providers
│   ├── types/           # TypeScript type definitions
│   ├── utils/           # Utility functions
│   ├── constants/       # Constants and config
│   ├── App.tsx          # Main app component (routing)
│   └── main.tsx         # Application entry point
├── public/              # Static assets
└── index.html           # HTML template
```

### Key Frontend Files Explained

#### 1. **Entry Point** - [`apps/frontend/src/main.tsx`](apps/frontend/src/main.tsx)

**Purpose**: Initializes React application.

**Flow**:
```tsx
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ToastProvider>      {/* Global toast notifications */}
      <App />            {/* Main app with routing */}
    </ToastProvider>
  </React.StrictMode>
)
```

#### 2. **Routing** - [`apps/frontend/src/App.tsx`](apps/frontend/src/App.tsx)

**Purpose**: Defines all application routes and navigation.

**Route Structure**:
- **Public Routes**: `/`, `/login`, `/register`
- **Student Routes**: `/student/*` (protected)
- **Admin Routes**: `/admin/*` (protected)
- **Center Routes**: `/center/*` (protected)

**Protected Routes**:
```tsx
<Route element={<ProtectedRoute requiredRole="student" />}>
  <Route path="/student/dashboard" element={<StudentDashboard />} />
  <Route path="/student/quizzes/create" element={<StudentQuizCreate />} />
  {/* ... more student routes */}
</Route>
```

**How ProtectedRoute Works**: [`apps/frontend/src/components/common/ProtectedRoute.tsx`](apps/frontend/src/components/common/ProtectedRoute.tsx)
1. Checks if user is authenticated
2. Checks if user has required role
3. Redirects to login if not authenticated
4. Redirects to user's dashboard if wrong role

#### 3. **API Service Layer** - [`apps/frontend/src/services/`](apps/frontend/src/services/)

**Purpose**: Centralized API communication with backend.

**Base API** - [`apps/frontend/src/services/api.ts`](apps/frontend/src/services/api.ts):
- Creates Axios instance with base URL
- Adds authentication token to headers
- Handles 401 errors (redirects to login)
- Configures CORS with credentials

**Service Example** - [`apps/frontend/src/services/quizService.ts`](apps/frontend/src/services/quizService.ts):
```typescript
export const quizService = {
  async createQuiz(data: CreateQuizRequest): Promise<GenerateQuizResponse> {
    const response = await api.post('/student/quizzes', {
      chapters: data.chapters,
      numOfQuestions: data.numOfQuestions,
      level: data.level,
    })
    return response.data
  },
  
  async submitQuiz(quizId: number, answers: SubmitQuizRequest) {
    const response = await api.post(`/student/quizzes/${quizId}/submit`, {
      answers: answers.answers,
    })
    return response.data
  }
}
```

**Service Files**:
- `api.ts` - Base Axios instance
- `auth.ts` - Authentication API calls
- `quizService.ts` - Quiz-related API calls
- `subjectService.ts` - Subject-related API calls
- `chapterService.ts` - Chapter-related API calls
- `resultService.ts` - Result-related API calls
- `centerService.ts` - Center-related API calls
- `courseService.ts` - Course-related API calls
- Admin services: `adminSubjectService.ts`, `adminChapterService.ts`, etc.

#### 4. **Components** - [`apps/frontend/src/components/`](apps/frontend/src/components/)

**Purpose**: Reusable UI components organized by feature.

**Component Categories**:

1. **Common Components** - [`apps/frontend/src/components/common/`](apps/frontend/src/components/common/)
   - `Button.tsx` - Reusable button component
   - `Card.tsx` - Card container component
   - `Input.tsx` - Form input component
   - `Modal.tsx` - Modal dialog component
   - `ProtectedRoute.tsx` - Route protection component
   - `Toast.tsx` - Notification component

2. **Layout Components** - [`apps/frontend/src/components/layout/`](apps/frontend/src/components/layout/)
   - `DashboardLayout.tsx` - Main dashboard wrapper
   - `Header.tsx` - Top navigation bar
   - `Sidebar.tsx` - Side navigation menu

3. **Feature Components** - [`apps/frontend/src/components/quizzes/`](apps/frontend/src/components/quizzes/)
   - `QuizForm.tsx` - Quiz creation form
   - `QuizView.tsx` - Quiz taking interface
   - `QuizResults.tsx` - Quiz results display
   - `QuizTimer.tsx` - Countdown timer

#### 5. **Pages** - [`apps/frontend/src/pages/`](apps/frontend/src/pages/)

**Purpose**: Page-level components that represent routes.

**Page Organization**:
- **Student Pages** - [`apps/frontend/src/pages/student/`](apps/frontend/src/pages/student/)
  - `Dashboard.tsx` - Student dashboard
  - `Subjects.tsx` - Subject list
  - `QuizCreate.tsx` - Create quiz page
  - `QuizView.tsx` - Take quiz page
  - `ResultDetail.tsx` - View result details

- **Admin Pages** - [`apps/frontend/src/pages/admin/`](apps/frontend/src/pages/admin/)
  - `Dashboard.tsx` - Admin dashboard
  - `Subjects.tsx` - Manage subjects
  - `AddSubject.tsx` - Add new subject
  - `EditSubject.tsx` - Edit subject
  - Similar for chapters, questions, students, centers

- **Center Pages** - [`apps/frontend/src/pages/center/`](apps/frontend/src/pages/center/)
  - `Dashboard.tsx` - Center dashboard
  - `Courses.tsx` - Manage courses
  - `AddCourse.tsx` - Add new course
  - `Profile.tsx` - Center profile

#### 6. **Context** - [`apps/frontend/src/context/`](apps/frontend/src/context/)

**Purpose**: Global state management using React Context API.

**Context Providers**:
- `ToastContext.tsx` - Global toast notifications
- `AuthContext.tsx` - Authentication state (if implemented)

#### 7. **Types** - [`apps/frontend/src/types/`](apps/frontend/src/types/)

**Purpose**: TypeScript type definitions for type safety.

**Type Files**:
- `quiz.types.ts` - Quiz-related types
- `subject.types.ts` - Subject-related types
- `chapter.types.ts` - Chapter-related types
- `auth.types.ts` - Authentication types

**Example**:
```typescript
export interface Quiz {
  id: number
  student_id: number
  chapters: number[]
  num_of_questions: number
  level: 'medium' | 'hard'
  status: 'in_progress' | 'submitted'
  created_at: string
}
```

---

## 🔗 How Backend and Frontend Connect

### Communication Flow

```
Frontend (React)          Backend (Laravel)          Database (MySQL)
     │                            │                          │
     │ 1. User Action            │                          │
     ├──────────────────────────>│                          │
     │                            │                          │
     │ 2. API Request             │                          │
     │    (POST /api/student/     │                          │
     │     quizzes)               │                          │
     │                            │                          │
     │                            │ 3. Route Handler         │
     │                            ├──────────────────────────>│
     │                            │                          │
     │                            │ 4. Middleware            │
     │                            │    (auth:sanctum)        │
     │                            │                          │
     │                            │ 5. Controller            │
     │                            │    (QuizController)      │
     │                            │                          │
     │                            │ 6. Model Query           │
     │                            ├──────────────────────────>│
     │                            │                          │
     │                            │ 7. Database Response     │
     │                            │<──────────────────────────┤
     │                            │                          │
     │                            │ 8. Process Data          │
     │                            │                          │
     │ 9. JSON Response           │                          │
     │<───────────────────────────┤                          │
     │                            │                          │
     │ 10. Update UI              │                          │
     │                            │                          │
```

### Authentication Flow

1. **Login Request**:
   - Frontend: User enters credentials → `authService.login()`
   - Service: POST to `/api/student/login`
   - Backend: `Student\AuthController@login`
   - Response: Returns token
   - Frontend: Stores token in `localStorage`

2. **Authenticated Request**:
   - Frontend: API call with token in header
   - Service: `api.ts` interceptor adds `Authorization: Bearer {token}`
   - Backend: `auth:sanctum` middleware validates token
   - Backend: Controller receives authenticated user

3. **Token Expiration**:
   - Backend: Returns 401 if token invalid
   - Frontend: `api.ts` interceptor catches 401
   - Frontend: Removes token, redirects to login

### API Request Example

**Frontend** (`quizService.ts`):
```typescript
const response = await api.post('/student/quizzes', {
  chapters: [1, 2, 3],
  numOfQuestions: 20,
  level: 'medium'
})
```

**Backend** (`routes/api.php`):
```php
Route::post('/quizzes', [QuizController::class, 'store']);
```

**Backend** (`QuizController.php`):
```php
public function store(Request $request): JsonResponse {
    $validated = $request->validate([...]);
    $studentId = auth()->user()->student->id;
    // ... create quiz logic
    return response()->json($response);
}
```

---

## 📊 Data Flow Examples

### Example 1: Creating a Quiz

**Step-by-Step Flow**:

1. **User Action** (Frontend):
   - Student navigates to `/student/quizzes/create`
   - Fills form: selects chapters, number of questions, level
   - Clicks "Create Quiz"

2. **Component** (`QuizCreate.tsx`):
   ```tsx
   const handleSubmit = async () => {
     const data = await quizService.createQuiz({
       chapters: selectedChapters,
       numOfQuestions: 20,
       level: 'medium'
     })
     navigate(`/student/quizzes/${data.quiz_id}`)
   }
   ```

3. **Service** (`quizService.ts`):
   ```typescript
   async createQuiz(data) {
     const response = await api.post('/student/quizzes', data)
     return response.data
   }
   ```

4. **API Interceptor** (`api.ts`):
   - Adds `Authorization: Bearer {token}` header
   - Sends request to `http://localhost:8000/api/student/quizzes`

5. **Route** (`routes/api.php`):
   ```php
   Route::post('/quizzes', [QuizController::class, 'store']);
   ```

6. **Middleware**:
   - `auth:sanctum` - Validates token
   - `student` - Verifies user role is 'student'

7. **Controller** (`QuizController@store`):
   ```php
   public function store(Request $request) {
     // Validate request
     $validated = $request->validate([...]);
     
     // Get authenticated student
     $studentId = auth()->user()->student->id;
     
     // Query questions from database
     $questions = Question::whereIn('chapter_id', $chapters)
       ->where('level', $level)
       ->inRandomOrder()
       ->limit($num)
       ->get();
     
     // Create quiz
     $quiz = Quiz::create([...]);
     
     // Create quiz_questions pivot records
     foreach ($questions as $q) {
       QuizQuestion::create([...]);
     }
     
     // Return response
     return response()->json([...]);
   }
   ```

8. **Response**:
   ```json
   {
     "message": "Quiz generated successfully",
     "quiz_id": 123,
     "questions": [...]
   }
   ```

9. **Frontend Update**:
   - Receives response
   - Navigates to `/student/quizzes/123`
   - Displays quiz questions

### Example 2: Submitting Quiz Answers

**Step-by-Step Flow**:

1. **User Action**:
   - Student answers all questions
   - Clicks "Submit Quiz"

2. **Component** (`QuizView.tsx`):
   ```tsx
   const handleSubmit = async () => {
     const result = await quizService.submitQuiz(quizId, {
       answers: answersArray
     })
     navigate(`/student/results/${result.id}`)
   }
   ```

3. **Service** (`quizService.ts`):
   ```typescript
   async submitQuiz(quizId, answers) {
     const response = await api.post(`/student/quizzes/${quizId}/submit`, {
       answers: answers.answers
     })
     return response.data
   }
   ```

4. **Controller** (`QuizController@submit`):
   ```php
   public function submit(Request $request, $quiz) {
     // Validate quiz ownership
     $quiz = Quiz::where('id', $quiz)
       ->where('student_id', $studentId)
       ->firstOrFail();
     
     // Validate answers
     $answers = $request->validate([...]);
     
     // Create result
     $result = Result::create([...]);
     
     // Process each answer
     foreach ($answers['answers'] as $item) {
       $question = Question::find($item['question_id']);
       $isCorrect = $item['answer'] === $question->correct_option;
       
       if ($isCorrect) $score++;
       
       ResultDetail::create([
         'result_id' => $result->id,
         'question_id' => $question->id,
         'student_answer' => $item['answer'],
         'is_correct' => $isCorrect,
         'question_snapshot' => $question->toArray()
       ]);
     }
     
     // Update result with score
     $result->update(['score' => $score]);
     
     // Mark quiz as submitted
     $quiz->update(['status' => 'submitted']);
     
     return response()->json($result);
   }
   ```

5. **Response**:
   ```json
   {
     "id": 456,
     "quiz_id": 123,
     "score": 18,
     "total_questions": 20,
     "resultDetails": [...]
   }
   ```

6. **Frontend Update**:
   - Displays result page with score and details
   - Shows correct/incorrect answers
   - Provides feedback

---

## 🎯 Key Features Explained

### 1. Quiz Generation System

**How it Works**:

1. **Student selects criteria**:
   - Chapters (multiple selection)
   - Number of questions
   - Difficulty level (medium/hard)

2. **Backend algorithm**:
   - Queries questions from selected chapters
   - Filters by requested level
   - If not enough questions, fills from other levels
   - Randomizes order
   - Limits to requested number

3. **Database structure**:
   - `quizzes` table stores quiz metadata
   - `quiz_questions` pivot table links quizzes to questions
   - Maintains question order via `order` column

**Files Involved**:
- Frontend: [`apps/frontend/src/pages/student/QuizCreate.tsx`](apps/frontend/src/pages/student/QuizCreate.tsx)
- Service: [`apps/frontend/src/services/quizService.ts`](apps/frontend/src/services/quizService.ts)
- Backend: [`apps/backend/app/Http/Controllers/Student/QuizController.php`](apps/backend/app/Http/Controllers/Student/QuizController.php)
- Model: [`apps/backend/app/Models/Quiz.php`](apps/backend/app/Models/Quiz.php)

### 2. Authentication & Authorization

**Authentication**:
- Laravel Sanctum provides token-based auth
- Token stored in `localStorage` (frontend)
- Token sent in `Authorization` header (requests)
- Backend validates token on each request

**Authorization**:
- Middleware checks user role
- `AdminMiddleware` - Only admins
- `StudentMiddleware` - Only students
- `CenterMiddleware` - Only centers

**Files Involved**:
- Frontend: [`apps/frontend/src/services/auth.ts`](apps/frontend/src/services/auth.ts)
- Frontend: [`apps/frontend/src/components/common/ProtectedRoute.tsx`](apps/frontend/src/components/common/ProtectedRoute.tsx)
- Backend: [`apps/backend/app/Http/Middleware/AdminMiddleware.php`](apps/backend/app/Http/Middleware/AdminMiddleware.php)
- Backend: [`apps/backend/routes/api.php`](apps/backend/routes/api.php)

### 3. Role-Based Access Control

**Three User Roles**:

1. **Student**:
   - View subjects, chapters, questions
   - Create and take quizzes
   - View results
   - Browse centers and courses

2. **Admin**:
   - Manage subjects, chapters, questions
   - Manage students and centers
   - Approve/block centers
   - View statistics

3. **Center**:
   - Manage courses
   - Update profile
   - View enrollments

**Implementation**:
- Routes grouped by role in `api.php`
- Middleware enforces role checks
- Frontend routes protected by `ProtectedRoute`
- Components conditionally render based on role

### 4. Results & Analysis System

**How it Works**:

1. **Quiz Submission**:
   - Student answers saved in `result_details` table
   - Each answer compared with correct answer
   - Score calculated (correct answers count)

2. **Result Storage**:
   - `results` table stores overall score
   - `result_details` stores individual answers
   - `question_snapshot` preserves question state at time of quiz

3. **Result Display**:
   - Shows total score and percentage
   - Lists all questions with student answers
   - Highlights correct/incorrect answers
   - Provides feedback

**Files Involved**:
- Backend: [`apps/backend/app/Http/Controllers/Student/QuizController.php`](apps/backend/app/Http/Controllers/Student/QuizController.php) (submit method)
- Backend: [`apps/backend/app/Http/Controllers/Student/ResultController.php`](apps/backend/app/Http/Controllers/Student/ResultController.php)
- Frontend: [`apps/frontend/src/pages/student/ResultDetail.tsx`](apps/frontend/src/pages/student/ResultDetail.tsx)

---

## 📁 File-by-File Breakdown

### Backend Files

#### Core Application Files

| File | Purpose | Key Responsibilities |
|------|---------|---------------------|
| [`apps/backend/routes/api.php`](apps/backend/routes/api.php) | API route definitions | Maps URLs to controllers, applies middleware |
| [`apps/backend/app/Http/Controllers/Controller.php`](apps/backend/app/Http/Controllers/Controller.php) | Base controller | Provides common controller functionality |
| [`apps/backend/app/Providers/AppServiceProvider.php`](apps/backend/app/Providers/AppServiceProvider.php) | Service provider | Bootstraps application services |

#### Student Controllers

| File | Purpose | Key Methods |
|------|---------|-------------|
| [`apps/backend/app/Http/Controllers/Student/QuizController.php`](apps/backend/app/Http/Controllers/Student/QuizController.php) | Quiz management | `store()`, `show()`, `submit()`, `destroy()` |
| [`apps/backend/app/Http/Controllers/Student/SubjectController.php`](apps/backend/app/Http/Controllers/Student/SubjectController.php) | Subject viewing | `index()`, `show()` |
| [`apps/backend/app/Http/Controllers/Student/ChapterController.php`](apps/backend/app/Http/Controllers/Student/ChapterController.php) | Chapter viewing | `index()`, `show()` |
| [`apps/backend/app/Http/Controllers/Student/ResultController.php`](apps/backend/app/Http/Controllers/Student/ResultController.php) | Result viewing | `index()`, `show()` |
| [`apps/backend/app/Http/Controllers/Student/AuthController.php`](apps/backend/app/Http/Controllers/Student/AuthController.php) | Student authentication | `register()`, `login()` |

#### Admin Controllers

| File | Purpose | Key Methods |
|------|---------|-------------|
| [`apps/backend/app/Http/Controllers/Admin/SubjectController.php`](apps/backend/app/Http/Controllers/Admin/SubjectController.php) | Subject management | `index()`, `store()`, `update()`, `destroy()` |
| [`apps/backend/app/Http/Controllers/Admin/ChapterController.php`](apps/backend/app/Http/Controllers/Admin/ChapterController.php) | Chapter management | `index()`, `store()`, `update()`, `destroy()` |
| [`apps/backend/app/Http/Controllers/Admin/QuestionController.php`](apps/backend/app/Http/Controllers/Admin/QuestionController.php) | Question management | `index()`, `store()`, `update()`, `destroy()` |
| [`apps/backend/app/Http/Controllers/Admin/StudentController.php`](apps/backend/app/Http/Controllers/Admin/StudentController.php) | Student management | `index()`, `show()`, `update()`, `destroy()` |
| [`apps/backend/app/Http/Controllers/Admin/CenterController.php`](apps/backend/app/Http/Controllers/Admin/CenterController.php) | Center management | `index()`, `show()`, `update()`, `approve()`, `block()` |

#### Models

| File | Purpose | Key Relationships |
|------|---------|-------------------|
| [`apps/backend/app/Models/User.php`](apps/backend/app/Models/User.php) | User accounts | Has one Student/Center, has many tokens |
| [`apps/backend/app/Models/Student.php`](apps/backend/app/Models/Student.php) | Student profiles | Belongs to User, Stream; has many Quiz, Result |
| [`apps/backend/app/Models/Quiz.php`](apps/backend/app/Models/Quiz.php) | Quiz instances | Belongs to Student; belongs to many Question |
| [`apps/backend/app/Models/Question.php`](apps/backend/app/Models/Question.php) | Questions | Belongs to Chapter; belongs to many Quiz |
| [`apps/backend/app/Models/Result.php`](apps/backend/app/Models/Result.php) | Quiz results | Belongs to Quiz, Student; has many ResultDetail |
| [`apps/backend/app/Models/Subject.php`](apps/backend/app/Models/Subject.php) | Subjects | Belongs to Stream; has many Chapter |
| [`apps/backend/app/Models/Chapter.php`](apps/backend/app/Models/Chapter.php) | Chapters | Belongs to Subject; has many Question |

#### Middleware

| File | Purpose | Logic |
|------|---------|-------|
| [`apps/backend/app/Http/Middleware/AdminMiddleware.php`](apps/backend/app/Http/Middleware/AdminMiddleware.php) | Admin authorization | Checks if user role is 'admin' |
| [`apps/backend/app/Http/Middleware/StudentMiddleware.php`](apps/backend/app/Http/Middleware/StudentMiddleware.php) | Student authorization | Checks if user role is 'student' |
| [`apps/backend/app/Http/Middleware/CenterMiddleware.php`](apps/backend/app/Http/Middleware/CenterMiddleware.php) | Center authorization | Checks if user role is 'center' |

### Frontend Files

#### Core Application Files

| File | Purpose | Key Responsibilities |
|------|---------|---------------------|
| [`apps/frontend/src/main.tsx`](apps/frontend/src/main.tsx) | Application entry point | Renders React app, wraps with providers |
| [`apps/frontend/src/App.tsx`](apps/frontend/src/App.tsx) | Main app component | Defines all routes, navigation structure |
| [`apps/frontend/index.html`](apps/frontend/index.html) | HTML template | Root HTML structure |

#### Services

| File | Purpose | Key Functions |
|------|---------|---------------|
| [`apps/frontend/src/services/api.ts`](apps/frontend/src/services/api.ts) | Base API client | Creates Axios instance, interceptors |
| [`apps/frontend/src/services/auth.ts`](apps/frontend/src/services/auth.ts) | Authentication | `login()`, `register()`, `logout()`, `isAuthenticated()` |
| [`apps/frontend/src/services/quizService.ts`](apps/frontend/src/services/quizService.ts) | Quiz operations | `createQuiz()`, `submitQuiz()`, `getQuizById()`, `deleteQuiz()` |
| [`apps/frontend/src/services/subjectService.ts`](apps/frontend/src/services/subjectService.ts) | Subject operations | `getSubjects()`, `getSubject()` |
| [`apps/frontend/src/services/resultService.ts`](apps/frontend/src/services/resultService.ts) | Result operations | `getResults()`, `getResult()` |

#### Components

| File | Purpose | Usage |
|------|---------|-------|
| [`apps/frontend/src/components/common/ProtectedRoute.tsx`](apps/frontend/src/components/common/ProtectedRoute.tsx) | Route protection | Wraps protected routes, checks auth/role |
| [`apps/frontend/src/components/common/Button.tsx`](apps/frontend/src/components/common/Button.tsx) | Reusable button | Used throughout app for buttons |
| [`apps/frontend/src/components/common/Card.tsx`](apps/frontend/src/components/common/Card.tsx) | Card container | Wraps content in card layout |
| [`apps/frontend/src/components/layout/DashboardLayout.tsx`](apps/frontend/src/components/layout/DashboardLayout.tsx) | Dashboard wrapper | Provides layout for dashboard pages |
| [`apps/frontend/src/components/quizzes/QuizView.tsx`](apps/frontend/src/components/quizzes/QuizView.tsx) | Quiz interface | Displays quiz questions, handles answers |
| [`apps/frontend/src/components/quizzes/QuizResults.tsx`](apps/frontend/src/components/quizzes/QuizResults.tsx) | Results display | Shows quiz results with details |

#### Pages

| File | Purpose | Route |
|------|---------|-------|
| [`apps/frontend/src/pages/auth/Login.tsx`](apps/frontend/src/pages/auth/Login.tsx) | Login page | `/login` |
| [`apps/frontend/src/pages/student/Dashboard.tsx`](apps/frontend/src/pages/student/Dashboard.tsx) | Student dashboard | `/student/dashboard` |
| [`apps/frontend/src/pages/student/QuizCreate.tsx`](apps/frontend/src/pages/student/QuizCreate.tsx) | Create quiz | `/student/quizzes/create` |
| [`apps/frontend/src/pages/student/QuizView.tsx`](apps/frontend/src/pages/student/QuizView.tsx) | Take quiz | `/student/quizzes/:id` |
| [`apps/frontend/src/pages/admin/Dashboard.tsx`](apps/frontend/src/pages/admin/Dashboard.tsx) | Admin dashboard | `/admin/dashboard` |
| [`apps/frontend/src/pages/admin/Subjects.tsx`](apps/frontend/src/pages/admin/Subjects.tsx) | Manage subjects | `/admin/subjects` |

---

## 🚶 Step-by-Step Walkthrough

### Scenario: Student Creates and Takes a Quiz

#### Step 1: Student Logs In

1. **User visits** `/login`
2. **Component**: [`apps/frontend/src/pages/auth/Login.tsx`](apps/frontend/src/pages/auth/Login.tsx)
3. **User enters** email and password
4. **On submit**:
   ```tsx
   const response = await authService.login(email, password)
   localStorage.setItem('token', response.token)
   navigate('/student/dashboard')
   ```
5. **Service**: [`apps/frontend/src/services/auth.ts`](apps/frontend/src/services/auth.ts)
   ```typescript
   async login(email, password) {
     const response = await api.post('/student/login', { email, password })
     return response.data
   }
   ```
6. **Backend**: [`apps/backend/app/Http/Controllers/Student/AuthController.php`](apps/backend/app/Http/Controllers/Student/AuthController.php)
   ```php
   public function login(Request $request) {
     // Validate credentials
     // Generate token
     return response()->json(['token' => $token]);
   }
   ```

#### Step 2: Student Navigates to Quiz Creation

1. **User clicks** "Create Quiz" from dashboard
2. **Route**: `/student/quizzes/create`
3. **Component**: [`apps/frontend/src/pages/student/QuizCreate.tsx`](apps/frontend/src/pages/student/QuizCreate.tsx)
4. **ProtectedRoute** checks authentication
5. **Page loads** with form

#### Step 3: Student Fills Quiz Form

1. **Component fetches** available subjects/chapters
2. **Service**: [`apps/frontend/src/services/subjectService.ts`](apps/frontend/src/services/subjectService.ts)
   ```typescript
   const subjects = await subjectService.getSubjects()
   ```
3. **Backend**: [`apps/backend/app/Http/Controllers/Student/SubjectController.php`](apps/backend/app/Http/Controllers/Student/SubjectController.php)
   ```php
   public function index() {
     $student = auth()->user()->student;
     $subjects = Subject::where('stream_id', $student->stream_id)->get();
     return response()->json($subjects);
   }
   ```
4. **User selects**:
   - Chapters: [1, 2, 3]
   - Number of questions: 20
   - Level: medium

#### Step 4: Student Submits Quiz Form

1. **Form submission**:
   ```tsx
   const data = await quizService.createQuiz({
     chapters: [1, 2, 3],
     numOfQuestions: 20,
     level: 'medium'
   })
   navigate(`/student/quizzes/${data.quiz_id}`)
   ```

2. **Service call**: [`apps/frontend/src/services/quizService.ts`](apps/frontend/src/services/quizService.ts)
   ```typescript
   async createQuiz(data) {
     const response = await api.post('/student/quizzes', data)
     return response.data
   }
   ```

3. **API interceptor**: [`apps/frontend/src/services/api.ts`](apps/frontend/src/services/api.ts)
   - Adds `Authorization: Bearer {token}` header
   - Sends POST to `http://localhost:8000/api/student/quizzes`

4. **Backend route**: [`apps/backend/routes/api.php`](apps/backend/routes/api.php)
   ```php
   Route::post('/quizzes', [QuizController::class, 'store']);
   ```

5. **Middleware**:
   - `auth:sanctum` validates token
   - `student` checks role

6. **Controller**: [`apps/backend/app/Http/Controllers/Student/QuizController.php`](apps/backend/app/Http/Controllers/Student/QuizController.php)
   ```php
   public function store(Request $request) {
     // Validate
     $validated = $request->validate([...]);
     
     // Get student
     $studentId = auth()->user()->student->id;
     
     // Query questions
     $questions = Question::whereIn('chapter_id', $chapters)
       ->where('level', 'medium')
       ->inRandomOrder()
       ->limit(20)
       ->get();
     
     // Create quiz
     $quiz = Quiz::create([...]);
     
     // Create quiz_questions
     foreach ($questions as $q) {
       QuizQuestion::create([...]);
     }
     
     return response()->json(['quiz_id' => $quiz->id, ...]);
   }
   ```

7. **Response**:
   ```json
   {
     "quiz_id": 123,
     "questions": [...]
   }
   ```

#### Step 5: Student Takes Quiz

1. **Page loads**: `/student/quizzes/123`
2. **Component**: [`apps/frontend/src/pages/student/QuizView.tsx`](apps/frontend/src/pages/student/QuizView.tsx)
3. **Fetches quiz**:
   ```tsx
   const quiz = await quizService.getQuizById(123)
   ```
4. **Displays questions** one by one
5. **Student answers** each question
6. **Answers stored** in component state

#### Step 6: Student Submits Quiz

1. **User clicks** "Submit Quiz"
2. **Component**:
   ```tsx
   const result = await quizService.submitQuiz(123, {
     answers: answersArray
   })
   navigate(`/student/results/${result.id}`)
   ```

3. **Service**: [`apps/frontend/src/services/quizService.ts`](apps/frontend/src/services/quizService.ts)
   ```typescript
   async submitQuiz(quizId, answers) {
     const response = await api.post(`/student/quizzes/${quizId}/submit`, {
       answers: answers.answers
     })
     return response.data
   }
   ```

4. **Backend**: [`apps/backend/app/Http/Controllers/Student/QuizController.php`](apps/backend/app/Http/Controllers/Student/QuizController.php)
   ```php
   public function submit(Request $request, $quiz) {
     // Validate quiz ownership
     $quiz = Quiz::where('id', $quiz)
       ->where('student_id', $studentId)
       ->firstOrFail();
     
     // Create result
     $result = Result::create([...]);
     
     // Process answers
     $score = 0;
     foreach ($answers['answers'] as $item) {
       $question = Question::find($item['question_id']);
       $isCorrect = $item['answer'] === $question->correct_option;
       
       if ($isCorrect) $score++;
       
       ResultDetail::create([
         'result_id' => $result->id,
         'question_id' => $question->id,
         'student_answer' => $item['answer'],
         'is_correct' => $isCorrect,
         'question_snapshot' => $question->toArray()
       ]);
     }
     
     // Update result
     $result->update(['score' => $score]);
     $quiz->update(['status' => 'submitted']);
     
     return response()->json($result);
   }
   ```

5. **Response**:
   ```json
   {
     "id": 456,
     "quiz_id": 123,
     "score": 18,
     "total_questions": 20,
     "resultDetails": [...]
   }
   ```

#### Step 7: Student Views Results

1. **Page loads**: `/student/results/456`
2. **Component**: [`apps/frontend/src/pages/student/ResultDetail.tsx`](apps/frontend/src/pages/student/ResultDetail.tsx)
3. **Fetches result**:
   ```tsx
   const result = await resultService.getResult(456)
   ```
4. **Displays**:
   - Total score: 18/20
   - Percentage: 90%
   - List of questions with answers
   - Correct/incorrect indicators
   - Feedback

---

## 🔍 Key Concepts Explained

### 1. RESTful API Design

**Principles**:
- **GET** - Retrieve resources
- **POST** - Create resources
- **PUT/PATCH** - Update resources
- **DELETE** - Delete resources

**Example**:
```
GET    /api/student/subjects        → List subjects
GET    /api/student/subjects/1      → Get subject by ID
POST   /api/student/quizzes         → Create quiz
GET    /api/student/quizzes/123     → Get quiz by ID
POST   /api/student/quizzes/123/submit → Submit quiz
DELETE /api/student/quizzes/123     → Delete quiz
```

### 2. Middleware Chain

**Request Flow**:
```
HTTP Request
    ↓
Global Middleware (CORS, etc.)
    ↓
Route Middleware (auth:sanctum)
    ↓
Role Middleware (student/admin/center)
    ↓
Controller Method
    ↓
Response
```

### 3. Eloquent Relationships

**Types**:
- **belongsTo** - One-to-one (inverse)
- **hasMany** - One-to-many
- **belongsToMany** - Many-to-many

**Example**:
```php
// Quiz belongs to Student
public function student() {
    return $this->belongsTo(Student::class);
}

// Quiz belongs to many Questions (through pivot)
public function questions() {
    return $this->belongsToMany(Question::class, 'quiz_questions')
        ->withPivot('order');
}
```

### 4. React Component Lifecycle

**Functional Components with Hooks**:
```tsx
function QuizView() {
  // State
  const [quiz, setQuiz] = useState(null)
  const [loading, setLoading] = useState(true)
  
  // Effect (runs on mount)
  useEffect(() => {
    fetchQuiz()
  }, [])
  
  // Functions
  const fetchQuiz = async () => {
    const data = await quizService.getQuizById(id)
    setQuiz(data)
    setLoading(false)
  }
  
  // Render
  return <div>...</div>
}
```

### 5. TypeScript Type Safety

**Benefits**:
- Catch errors at compile time
- Better IDE autocomplete
- Self-documenting code

**Example**:
```typescript
interface Quiz {
  id: number
  student_id: number
  chapters: number[]
  level: 'medium' | 'hard'
  status: 'in_progress' | 'submitted'
}

function createQuiz(data: CreateQuizRequest): Promise<Quiz> {
  // TypeScript ensures correct types
}
```

---

## 📚 Additional Resources

### Configuration Files

- **Backend**: [`apps/backend/config/`](apps/backend/config/)
  - `sanctum.php` - Authentication configuration
  - `cors.php` - CORS settings
  - `database.php` - Database connection

- **Frontend**: 
  - [`apps/frontend/vite.config.ts`](apps/frontend/vite.config.ts) - Vite configuration
  - [`apps/frontend/tailwind.config.js`](apps/frontend/tailwind.config.js) - Tailwind CSS config
  - [`apps/frontend/tsconfig.json`](apps/frontend/tsconfig.json) - TypeScript config

### Database Migrations

All migrations in [`apps/backend/database/migrations/`](apps/backend/database/migrations/) define the database schema:
- `create_users_table.php` - User accounts
- `create_students_table.php` - Student profiles
- `create_quizzes_table.php` - Quiz instances
- `create_quiz_questions_table.php` - Quiz-Question pivot
- `create_results_table.php` - Quiz results
- `create_result_details_table.php` - Answer details

---

## 🎓 Summary

This codebase implements a **full-stack educational platform** with:

1. **Backend (Laravel)**: RESTful API with authentication, role-based access, and database management
2. **Frontend (React)**: Modern SPA with TypeScript, routing, and state management
3. **Communication**: JSON API with token-based authentication
4. **Features**: Quiz generation, submission, results analysis, content management

**Key Strengths**:
- ✅ Clean separation of concerns
- ✅ Type-safe TypeScript code
- ✅ RESTful API design
- ✅ Role-based access control
- ✅ Reusable components
- ✅ Comprehensive error handling

**For Your Exam**:
- Walk through the **data flow** from user action to database and back
- Explain **authentication and authorization** flow
- Show how **components connect** to services to controllers
- Demonstrate **quiz generation algorithm**
- Explain **database relationships** and models

---

**Good luck with your graduation project exam! 🎉**

