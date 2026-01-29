# Rafiq Platform - Complete Documentation

## Table of Contents
1. [Platform Overview](#platform-overview)
2. [User Roles & Permissions](#user-roles--permissions)
3. [Complete User Flows](#complete-user-flows)
4. [All Features](#all-features)
5. [Use Cases](#use-cases)
6. [Test Cases](#test-cases)
7. [API Endpoints Reference](#api-endpoints-reference)
8. [Data Models & Relationships](#data-models--relationships)
9. [Database Schema](#database-schema)

---

## Platform Overview

**Rafiq Platform** is a comprehensive educational management system designed for Libyan high school students to prepare for final exams. The platform provides organized past year questions, review materials, and customized quiz generation.

### Key Characteristics
- **Two Major Streams**: Science and Literature
- **Organized Content Hierarchy**: Streams → Subjects → Chapters → Questions
- **Customized Quiz System**: Students can generate quizzes with selected chapters, difficulty levels, and question counts
- **Results Analysis**: Detailed review of quiz performance with correct/incorrect answer breakdown
- **Educational Centers**: Course listings and information
- **Three User Roles**: Student, Admin, Center

### Technology Stack
- **Backend**: Laravel 12 API with Laravel Sanctum authentication
- **Frontend**: React 18 + TypeScript + Vite
- **Database**: MySQL/PostgreSQL
- **Styling**: Tailwind CSS
- **State Management**: React Context API + Custom Hooks

---

## User Roles & Permissions

### 1. Student
**Status**: Auto-approved upon registration

**Capabilities**:
- View subjects filtered by their stream (science/literature)
- Browse chapters and questions within their stream
- Generate customized quizzes
- Take quizzes with timer
- View quiz results and detailed analysis
- Browse educational centers and courses
- Update own profile

**Restrictions**:
- Cannot access content outside their stream
- Cannot create/edit subjects, chapters, or questions
- Cannot manage other users

### 2. Admin
**Status**: Pre-created, no registration

**Capabilities**:
- Full platform management
- Create, read, update, delete subjects
- Create, read, update, delete chapters
- Create, read, update, delete questions
- Manage students (CRUD operations)
- Manage centers (approve, block, delete)
- View platform statistics and analytics
- Access all content regardless of stream

**Restrictions**:
- Cannot take quizzes
- Cannot create courses

### 3. Center
**Status**: Requires admin approval (starts as "pending")

**Capabilities**:
- Create and manage courses
- Update own profile (location, phone, description, image)
- View own courses

**Restrictions**:
- Cannot access until approved by admin
- Cannot create/edit subjects, chapters, or questions
- Cannot manage students or other centers
- Cannot view quiz results

---

## Complete User Flows

### Flow 1: Student Registration & Onboarding

```
1. Student visits registration page
   ↓
2. Fills registration form:
   - Name
   - Username (unique)
   - Password (min 6 characters)
   - Email (unique)
   - Stream selection (science/literature)
   ↓
3. Submits registration
   ↓
4. Backend creates:
   - User record (role: student, status: approve)
   - Student record (linked to user, stream_id)
   ↓
5. Student is auto-approved
   ↓
6. Student can immediately login
```

**API Endpoints Used**:
- `POST /api/student/register`
- `POST /api/student/login`

---

### Flow 2: Center Registration & Approval

```
1. Center visits registration page
   ↓
2. Fills registration form:
   - Center name
   - Username (unique)
   - Password (min 6 characters)
   - Location
   - Phone number
   ↓
3. Submits registration
   ↓
4. Backend creates:
   - User record (role: center, status: pending)
   - Center record (linked to user)
   ↓
5. Center status is "pending"
   ↓
6. Center cannot login until approved
   ↓
7. Admin views center requests
   ↓
8. Admin approves center
   ↓
9. Center status changes to "approve"
   ↓
10. Center can now login
```

**API Endpoints Used**:
- `POST /api/center/register`
- `GET /api/admin/centers` (admin)
- `POST /api/admin/centers/{id}/approve` (admin)
- `POST /api/center/login`

---

### Flow 3: Student Learning Flow

```
1. Student logs in
   ↓
2. Views dashboard with statistics
   ↓
3. Navigates to Subjects page
   ↓
4. Sees subjects filtered by their stream
   ↓
5. Clicks on a subject
   ↓
6. Views subject details with chapters list
   ↓
7. Clicks on a chapter
   ↓
8. Views chapter details:
   - Chapter description
   - Materials
   - List of questions
   ↓
9. Can browse questions or create quiz
```

**API Endpoints Used**:
- `GET /api/student/subjects`
- `GET /api/student/subjects/{id}`
- `GET /api/student/chapters/{id}`

---

### Flow 4: Quiz Creation & Taking Flow

```
1. Student navigates to "Create Quiz" page
   ↓
2. Selects one or more chapters (checkboxes)
   ↓
3. Sets number of questions (1-50 slider)
   ↓
4. Selects difficulty level (medium/hard)
   ↓
5. Clicks "Generate Quiz"
   ↓
6. Backend:
   - Validates input
   - Randomly selects questions from selected chapters
   - Prefers questions with requested difficulty
   - Fills remaining with other difficulty if needed
   - Creates Quiz record (status: in_progress)
   - Creates QuizQuestion records (pivot table)
   ↓
7. Student redirected to quiz view page
   ↓
8. Quiz interface displays:
   - Timer (60 minutes, persistent)
   - Question navigation (previous/next)
   - Question mini-map
   - Progress bar
   - Answer selection interface
   ↓
9. Student answers questions
   ↓
10. Answers stored in sessionStorage
   ↓
11. Student can navigate between questions
   ↓
12. When ready, clicks "Submit Quiz"
   ↓
13. Backend:
    - Validates quiz ownership
    - Validates quiz status (must be in_progress)
    - Calculates score
    - Creates Result record
    - Creates ResultDetail records (one per question)
    - Updates Quiz status to "submitted"
   ↓
14. Student redirected to results page
   ↓
15. Results display:
    - Score percentage
    - Correct/incorrect count
    - Passing indicator (≥60%)
    - Detailed question review
    - Correct answers highlighted in green
    - Incorrect answers highlighted in red
```

**API Endpoints Used**:
- `POST /api/student/quizzes`
- `GET /api/student/quizzes/{id}`
- `POST /api/student/quizzes/{id}/submit`
- `GET /api/student/results/{id}`

---

### Flow 5: Admin Content Management Flow

```
1. Admin logs in
   ↓
2. Views dashboard with statistics
   ↓
3. Navigates to Subjects management
   ↓
4. Creates new subject:
   - Name
   - Stream selection (science/literature)
   ↓
5. Subject created
   ↓
6. Admin navigates to Chapters
   ↓
7. Selects subject
   ↓
8. Creates new chapter:
   - Name
   - Description
   - Materials
   - Order
   ↓
9. Chapter created under subject
   ↓
10. Admin navigates to Questions
   ↓
11. Selects stream → subject → chapter
   ↓
12. Creates new question:
    - Question text
    - Type (MCQ/True-False)
    - Difficulty (medium/hard)
    - Options (for MCQ)
    - Correct answer
   ↓
13. Question created
   ↓
14. Content is now available to students
```

**API Endpoints Used**:
- `POST /api/admin/subjects`
- `GET /api/admin/subjects/{subjectId}/chapters`
- `POST /api/admin/subjects/{subjectId}/chapters`
- `GET /api/admin/subjects/{subjectId}/chapters/{chapterId}/questions`
- `POST /api/admin/subjects/{subjectId}/chapters/{chapterId}/questions`

---

### Flow 6: Center Course Management Flow

```
1. Center logs in (must be approved)
   ↓
2. Views dashboard
   ↓
3. Navigates to Courses page
   ↓
4. Views list of own courses
   ↓
5. Clicks "Add Course"
   ↓
6. Fills course form:
   - Title
   - Description
   - Subject selection
   - Start date
   - End date
   - Teacher name
   ↓
7. Submits course
   ↓
8. Course created (status: available)
   ↓
9. Course visible to students browsing courses
   ↓
10. Center can edit or delete courses
```

**API Endpoints Used**:
- `GET /api/center/courses`
- `POST /api/center/courses`
- `PUT /api/center/courses/{id}`
- `DELETE /api/center/courses/{id}`

---

### Flow 7: Student Results Review Flow

```
1. Student navigates to Results page
   ↓
2. Views list of all completed quizzes
   ↓
3. Each result shows:
   - Quiz date
   - Score percentage
   - Number of questions
   - Passing status
   ↓
4. Clicks on a result
   ↓
5. Views detailed result:
   - All questions
   - Student's answers
   - Correct answers
   - Correct answers highlighted (green)
   - Incorrect answers highlighted (red)
   - Score breakdown
   ↓
6. Can review each question individually
```

**API Endpoints Used**:
- `GET /api/student/results`
- `GET /api/student/results/{id}`

---

### Flow 8: Admin Center Approval Flow

```
1. Admin navigates to Centers page
   ↓
2. Views list of all centers
   ↓
3. Filters by status (pending, approved, blocked)
   ↓
4. Clicks on a pending center
   ↓
5. Views center details:
   - Name, location, phone
   - Registration date
   - Status
   ↓
6. Admin clicks "Approve"
   ↓
7. Center status changes to "approve"
   ↓
8. Center can now login
   ↓
9. Admin can also block or delete centers
```

**API Endpoints Used**:
- `GET /api/admin/centers`
- `GET /api/admin/centers/{id}`
- `POST /api/admin/centers/{id}/approve`
- `POST /api/admin/centers/{id}/block`
- `DELETE /api/admin/centers/{id}`

---

## All Features

### Authentication & Authorization Features

#### 1. Multi-Role Authentication
- **General Login**: Single endpoint supporting all roles (student, center, admin)
- **Role-Specific Login**: Separate endpoints for student and center
- **Token-Based Auth**: Laravel Sanctum token authentication
- **Status-Based Access**: Account status (pending/approve/blocked) controls access
- **Password Security**: Bcrypt hashing, minimum 6 characters

#### 2. Registration
- **Student Registration**: Auto-approved, requires stream selection
- **Center Registration**: Requires admin approval, starts as "pending"
- **Validation**: Unique username, unique email (students), required fields

#### 3. Protected Routes
- **Route Guards**: Middleware protection on all routes
- **Role-Based Access**: Different routes for different roles
- **Token Validation**: Automatic token validation on protected routes

---

### Student Features

#### 1. Dashboard
- Statistics cards (subjects count, chapters count, quizzes count, average score)
- Recent quiz results feed
- Personalized greeting with user name

#### 2. Subject Management (View Only)
- View subjects filtered by student's stream
- Subject cards with chapter counts
- Navigate to subject details

#### 3. Chapter Management (View Only)
- View chapters for subjects in student's stream
- Chapter materials and descriptions
- Question lists per chapter

#### 4. Quiz System
- **Quiz Creation**:
  - Select multiple chapters
  - Set question count (1-50)
  - Choose difficulty level (medium/hard)
  - Automatic question randomization
- **Quiz Taking**:
  - Persistent timer (60 minutes, based on creation time)
  - Question navigation (previous/next)
  - Question mini-map with answered indicator
  - Progress bar
  - Answer selection interface
  - Auto-submit on timer expiration
- **Quiz Results**:
  - Score calculation
  - Passing score indicator (≥60%)
  - Detailed question review
  - Correct/incorrect answer highlighting
  - Celebration animation on passing

#### 5. Results & Analytics
- List of all completed quizzes
- Result details with score breakdown
- Question-by-question review
- Correct/incorrect answer display
- Percentage and grade display

#### 6. Centers & Courses (View Only)
- Browse available centers
- View center details
- Browse courses offered by centers
- View course details

#### 7. Profile Management
- View own profile
- Update profile information
- Stream information display

---

### Admin Features

#### 1. Dashboard & Statistics
- Platform-wide statistics:
  - Total students
  - Total centers
  - Total subjects
  - Total chapters
  - Total questions
- Center status breakdown (approved, pending, blocked)
- Student stream distribution (science, literature)
- Quick access to all management pages

#### 2. Subject Management (CRUD)
- Create subjects with stream assignment
- List all subjects with chapter counts
- Update subject details
- Delete subjects (cascade: deletes chapters and questions)
- Stream filtering (science, literature, all)
- Search functionality
- Duplicate name prevention

#### 3. Chapter Management (CRUD)
- Create chapters under subjects
- List chapters by subject with question counts
- Update chapter details
- Delete chapters (cascade: deletes questions)
- Chapter ordering system
- Filter by question presence (with/without questions)
- Search functionality

#### 4. Question Management (CRUD)
- Create questions (MCQ and True/False)
- List questions by chapter
- Update question details
- Delete questions
- Question type validation (mcq/tf)
- Difficulty level (medium/hard)
- Options validation and correct answer verification
- Hierarchical filtering (stream → subject → chapter)
- Search functionality

#### 5. Student Management (CRUD)
- Create students with stream assignment
- List all students with stream information
- View student details
- Update student information
- Delete students
- Stream-based filtering and statistics
- Search functionality
- Duplicate username/email prevention

#### 6. Center Management (CRUD + Approval)
- View all centers
- View center details
- Approve centers (changes status from pending to approve)
- Block centers (changes status to blocked)
- Delete centers
- Status filtering (approved, pending, blocked)
- Center profile management
- Search functionality

---

### Center Features

#### 1. Dashboard
- Statistics (total courses, center views, course views)
- Overview information

#### 2. Course Management (CRUD)
- Create courses with subject selection
- List all own courses (grid view)
- Update course details
- Delete courses
- Course status management (available/done)
- Subject selection
- Search functionality

#### 3. Profile Management
- View profile information
- Edit profile (location, phone, description)
- Image upload with preview
- Image validation (PNG/JPG, max 2MB)
- Automatic old image cleanup
- Read-only fields (name, username, email, status)

---

### UI/UX Features

#### 1. Toast Notifications
- Success, error, info, warning types
- Slide-in animations from sides
- Auto-dismiss with configurable duration
- Time-based greetings on login/logout

#### 2. Loading States
- Skeleton screens for better UX
- Loading spinners
- Optimized loading (no loading state for error pages)

#### 3. Empty States
- Friendly illustrations for empty data
- Helpful messages
- Action buttons to add content

#### 4. Error Handling
- User-friendly error messages
- 404/403 pages with Lottie animations
- Network error handling
- Form validation errors

#### 5. Responsive Design
- Mobile-first approach
- Tailwind CSS utilities
- Responsive breakpoints (sm, md, lg, xl)
- Mobile navigation menu

#### 6. Dark Mode
- Full dark mode support
- Consistent color scheme
- Theme-aware components

#### 7. Animations
- Framer Motion for page transitions
- Card animations
- List item animations
- Lottie animations for error pages and celebrations

---

### Security Features

#### Backend Security
- Sanctum token authentication
- Password hashing (bcrypt)
- Role-based access control
- Resource ownership validation
- Status-based access (approve/pending/blocked)
- Middleware protection on all routes
- Input validation (Laravel validation rules)
- SQL injection prevention (Eloquent ORM)
- XSS prevention (Laravel escaping)
- File upload validation (type, size)
- Cascade deletion prevents orphaned records
- Foreign key constraints
- Generic error messages (don't expose system details)

#### Frontend Security
- React's built-in XSS protection
- Input sanitization
- Safe rendering of user content
- Token storage in localStorage
- Automatic token inclusion in requests
- Token cleanup on logout
- Protected routes require authentication
- Client-side validation
- File type and size validation

---

### Performance Optimizations

#### Backend Performance
- Eager loading (`with()` relationships)
- Count relationships (`withCount()`)
- Indexed foreign keys
- Efficient queries (no N+1 problems)
- Minimal data in responses
- Pagination-ready structure

#### Frontend Performance
- Service-level caching
- Promise deduplication
- useRef to prevent duplicate calls
- Cache invalidation on mutations
- useMemo for expensive computations
- Conditional rendering
- Lazy loading ready
- Optimized re-renders
- Lottie animation caching

---

## Use Cases

### Use Case 1: New Student Onboarding
**Actor**: New Student  
**Goal**: Register and start learning

**Steps**:
1. Student visits platform
2. Clicks "Register"
3. Selects "Student" registration
4. Fills form with personal details and stream
5. Submits registration
6. Immediately logs in
7. Views dashboard
8. Starts browsing subjects

**Success Criteria**: Student can register, login, and access content in their stream

---

### Use Case 2: Student Taking a Quiz
**Actor**: Student  
**Goal**: Test knowledge with a customized quiz

**Steps**:
1. Student navigates to "Create Quiz"
2. Selects chapters from different subjects
3. Sets question count to 30
4. Selects "hard" difficulty
5. Generates quiz
6. Answers all questions within time limit
7. Submits quiz
8. Reviews results with detailed feedback

**Success Criteria**: Quiz created, taken, and results displayed correctly

---

### Use Case 3: Admin Adding New Content
**Actor**: Admin  
**Goal**: Add new exam questions to the platform

**Steps**:
1. Admin logs in
2. Navigates to Questions management
3. Selects stream → subject → chapter
4. Clicks "Add Question"
5. Fills question form (MCQ type)
6. Adds 4 options
7. Marks correct answer
8. Sets difficulty to "hard"
9. Saves question
10. Question appears in chapter

**Success Criteria**: Question created and visible to students in that stream

---

### Use Case 4: Center Creating a Course
**Actor**: Center (Approved)  
**Goal**: Create a new course offering

**Steps**:
1. Center logs in
2. Navigates to Courses page
3. Clicks "Add Course"
4. Fills course details:
   - Title: "Advanced Mathematics"
   - Subject: Mathematics
   - Description: Course description
   - Start date: Next month
   - End date: 3 months later
   - Teacher: Dr. Ahmed
5. Saves course
6. Course appears in list
7. Students can view course

**Success Criteria**: Course created and visible to students

---

### Use Case 5: Admin Approving a Center
**Actor**: Admin  
**Goal**: Approve a pending center registration

**Steps**:
1. Admin logs in
2. Navigates to Centers page
3. Filters by "Pending" status
4. Views pending center details
5. Reviews center information
6. Clicks "Approve"
7. Center status changes to "approved"
8. Center can now login

**Success Criteria**: Center approved and can access platform

---

### Use Case 6: Student Reviewing Past Results
**Actor**: Student  
**Goal**: Review performance on past quizzes

**Steps**:
1. Student logs in
2. Navigates to Results page
3. Views list of all completed quizzes
4. Clicks on a specific result
5. Reviews detailed breakdown:
   - Questions answered correctly
   - Questions answered incorrectly
   - Correct answers for wrong questions
6. Identifies weak areas
7. Plans to focus on those chapters

**Success Criteria**: Student can view and analyze past quiz results

---

### Use Case 7: Admin Managing Platform Content
**Actor**: Admin  
**Goal**: Organize and maintain educational content

**Steps**:
1. Admin creates new subject "Physics" for science stream
2. Adds chapters to Physics subject
3. Adds questions to each chapter
4. Organizes questions by difficulty
5. Updates existing questions
6. Deletes outdated content
7. Students see updated content

**Success Criteria**: Content hierarchy maintained and accessible to students

---

### Use Case 8: Center Updating Profile
**Actor**: Center  
**Goal**: Update center information and image

**Steps**:
1. Center logs in
2. Navigates to Profile page
3. Updates location
4. Updates phone number
5. Updates description
6. Uploads new center image
7. Saves changes
8. Updated information visible to students

**Success Criteria**: Profile updated and visible to students

---

## Test Cases

### Authentication Test Cases

#### TC-AUTH-001: Student Registration
**Test Case ID**: TC-AUTH-001  
**Test Case Name**: Student Registration with Valid Data  
**Priority**: High  
**Preconditions**: None

**Test Steps**:
1. Navigate to registration page
2. Select "Student" registration
3. Enter valid name: "Ahmed Ali"
4. Enter unique username: "ahmed123"
5. Enter password: "password123"
6. Enter unique email: "ahmed@example.com"
7. Select stream: "science"
8. Click "Register"

**Expected Result**: 
- Registration successful
- User created with role "student" and status "approve"
- Student record created with stream_id
- Redirected to login page or auto-logged in
- Success message displayed

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

#### TC-AUTH-002: Student Registration with Duplicate Username
**Test Case ID**: TC-AUTH-002  
**Test Case Name**: Student Registration with Duplicate Username  
**Priority**: High  
**Preconditions**: User with username "ahmed123" already exists

**Test Steps**:
1. Navigate to registration page
2. Enter name: "Ahmed Ali"
3. Enter username: "ahmed123" (duplicate)
4. Enter password: "password123"
5. Enter email: "newemail@example.com"
6. Select stream: "science"
7. Click "Register"

**Expected Result**: 
- Registration fails
- Error message: "Username already taken"
- User not created
- Form remains with entered data

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

#### TC-AUTH-003: Center Registration
**Test Case ID**: TC-AUTH-003  
**Test Case Name**: Center Registration with Valid Data  
**Priority**: High  
**Preconditions**: None

**Test Steps**:
1. Navigate to registration page
2. Select "Center" registration
3. Enter center name: "Elite Education Center"
4. Enter unique username: "elite123"
5. Enter password: "password123"
6. Enter location: "Tripoli"
7. Enter phone: "0912345678"
8. Click "Register"

**Expected Result**: 
- Registration successful
- User created with role "center" and status "pending"
- Center record created
- Message: "Center registered, waiting approval"
- Cannot login until approved

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

#### TC-AUTH-004: Student Login with Valid Credentials
**Test Case ID**: TC-AUTH-004  
**Test Case Name**: Student Login with Valid Credentials  
**Priority**: High  
**Preconditions**: Student account exists and is approved

**Test Steps**:
1. Navigate to login page
2. Enter valid username
3. Enter valid password
4. Click "Login"

**Expected Result**: 
- Login successful
- Token received and stored
- User data stored
- Redirected to student dashboard
- Welcome message displayed

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

#### TC-AUTH-005: Student Login with Invalid Credentials
**Test Case ID**: TC-AUTH-005  
**Test Case Name**: Student Login with Invalid Credentials  
**Priority**: High  
**Preconditions**: Student account exists

**Test Steps**:
1. Navigate to login page
2. Enter valid username
3. Enter incorrect password
4. Click "Login"

**Expected Result**: 
- Login fails
- Error message: "Invalid credentials"
- Token not created
- Remains on login page

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

#### TC-AUTH-006: Center Login While Pending
**Test Case ID**: TC-AUTH-006  
**Test Case Name**: Center Login While Status is Pending  
**Priority**: Medium  
**Preconditions**: Center account exists with status "pending"

**Test Steps**:
1. Navigate to login page
2. Enter center username
3. Enter password
4. Click "Login"

**Expected Result**: 
- Login fails
- Error message: "Account not approved"
- Token not created
- Remains on login page

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

#### TC-AUTH-007: Access Protected Route Without Token
**Test Case ID**: TC-AUTH-007  
**Test Case Name**: Access Protected Route Without Authentication Token  
**Priority**: High  
**Preconditions**: User not logged in

**Test Steps**:
1. Try to access `/student/dashboard` directly
2. No token in localStorage

**Expected Result**: 
- Request returns 401 Unauthorized
- Redirected to login page
- Error message displayed

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

### Quiz System Test Cases

#### TC-QUIZ-001: Create Quiz with Valid Parameters
**Test Case ID**: TC-QUIZ-001  
**Test Case Name**: Create Quiz with Valid Parameters  
**Priority**: High  
**Preconditions**: Student logged in, chapters with questions exist

**Test Steps**:
1. Navigate to "Create Quiz" page
2. Select 2 chapters (checkboxes)
3. Set question count to 20 (slider)
4. Select difficulty: "medium"
5. Click "Generate Quiz"

**Expected Result**: 
- Quiz created successfully
- 20 questions selected randomly from chosen chapters
- Quiz status: "in_progress"
- Redirected to quiz view page
- Timer starts (60 minutes)
- Questions displayed

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

#### TC-QUIZ-002: Create Quiz with Insufficient Questions
**Test Case ID**: TC-QUIZ-002  
**Test Case Name**: Create Quiz Requesting More Questions Than Available  
**Priority**: Medium  
**Preconditions**: Student logged in, chapters with only 5 questions exist

**Test Steps**:
1. Navigate to "Create Quiz" page
2. Select chapter with 5 questions
3. Set question count to 20
4. Select difficulty: "medium"
5. Click "Generate Quiz"

**Expected Result**: 
- Warning message displayed: "Not enough questions available"
- Quiz created with available questions (5)
- Message indicates fewer questions than requested
- Quiz still created and usable

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

#### TC-QUIZ-003: Answer Questions and Navigate
**Test Case ID**: TC-QUIZ-003  
**Test Case Name**: Answer Questions and Navigate Between Them  
**Priority**: High  
**Preconditions**: Quiz created and in progress

**Test Steps**:
1. View quiz with 20 questions
2. Answer question 1: Select option A
3. Click "Next"
4. Answer question 2: Select option B
5. Click "Previous"
6. Verify answer to question 1 is still selected
7. Click question number 5 in mini-map
8. Answer question 5
9. Verify progress bar updated

**Expected Result**: 
- Answers saved when navigating
- Previous answer visible when returning
- Mini-map navigation works
- Progress bar updates correctly
- Answered questions highlighted in mini-map

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

#### TC-QUIZ-004: Submit Quiz with All Questions Answered
**Test Case ID**: TC-QUIZ-004  
**Test Case Name**: Submit Quiz with All Questions Answered  
**Priority**: High  
**Preconditions**: Quiz in progress, all questions answered

**Test Steps**:
1. Answer all 20 questions
2. Click "Submit Quiz"
3. Confirm submission

**Expected Result**: 
- Quiz submitted successfully
- Result created with score
- Quiz status changed to "submitted"
- Redirected to results page
- Score displayed correctly
- All answers saved

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

#### TC-QUIZ-005: Submit Quiz with Unanswered Questions
**Test Case ID**: TC-QUIZ-005  
**Test Case Name**: Submit Quiz with Some Questions Unanswered  
**Priority**: Medium  
**Preconditions**: Quiz in progress, only 15 out of 20 questions answered

**Test Steps**:
1. Answer 15 questions
2. Leave 5 questions unanswered
3. Click "Submit Quiz"
4. Confirm dialog appears
5. Confirm submission

**Expected Result**: 
- Confirmation dialog: "You have unanswered questions. Submit anyway?"
- On confirmation, quiz submitted
- Unanswered questions marked as incorrect
- Result created with score (15/20 = 75%)
- Redirected to results page

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

#### TC-QUIZ-006: Timer Expiration Auto-Submit
**Test Case ID**: TC-QUIZ-006  
**Test Case Name**: Quiz Auto-Submits When Timer Reaches Zero  
**Priority**: High  
**Preconditions**: Quiz created, timer running

**Test Steps**:
1. Start quiz with 60-minute timer
2. Answer some questions
3. Wait for timer to reach 0 (or manually set timer to 0)
4. Observe auto-submit

**Expected Result**: 
- Timer counts down correctly
- When timer reaches 0, quiz auto-submits
- All answered questions saved
- Unanswered questions marked incorrect
- Result created
- Redirected to results page
- Message: "Time expired. Quiz auto-submitted."

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

#### TC-QUIZ-007: View Quiz Results
**Test Case ID**: TC-QUIZ-007  
**Test Case Name**: View Detailed Quiz Results  
**Priority**: High  
**Preconditions**: Quiz submitted, result exists

**Test Steps**:
1. Navigate to Results page
2. View list of completed quizzes
3. Click on a result
4. Review detailed breakdown

**Expected Result**: 
- Result list displays all completed quizzes
- Each result shows: date, score, question count
- Detailed view shows:
  - Score percentage
  - Correct/incorrect count
  - Passing indicator (≥60%)
  - All questions with answers
  - Correct answers highlighted in green
  - Incorrect answers highlighted in red
  - Correct answer shown for wrong questions

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

#### TC-QUIZ-008: Access Another Student's Quiz
**Test Case ID**: TC-QUIZ-008  
**Test Case Name**: Attempt to Access Another Student's Quiz  
**Priority**: High  
**Preconditions**: Student A logged in, Quiz belongs to Student B

**Test Steps**:
1. Student A tries to access quiz ID belonging to Student B
2. Make request to `/api/student/quizzes/{other_student_quiz_id}`

**Expected Result**: 
- Request returns 403 Forbidden or 404 Not Found
- Error message: "You don't have permission" or "Quiz not found"
- Quiz not displayed
- Security maintained

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

### Admin Content Management Test Cases

#### TC-ADMIN-001: Create Subject
**Test Case ID**: TC-ADMIN-001  
**Test Case Name**: Admin Creates New Subject  
**Priority**: High  
**Preconditions**: Admin logged in

**Test Steps**:
1. Navigate to Subjects management
2. Click "Add Subject"
3. Enter name: "Physics"
4. Select stream: "science"
5. Click "Save"

**Expected Result**: 
- Subject created successfully
- Subject appears in subjects list
- Subject has 0 chapters initially
- Success message displayed

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

#### TC-ADMIN-002: Create Subject with Duplicate Name
**Test Case ID**: TC-ADMIN-002  
**Test Case Name**: Admin Creates Subject with Duplicate Name  
**Priority**: Medium  
**Preconditions**: Subject "Physics" already exists

**Test Steps**:
1. Navigate to Subjects management
2. Click "Add Subject"
3. Enter name: "Physics" (duplicate)
4. Select stream: "science"
5. Click "Save"

**Expected Result**: 
- Creation fails
- Error message: "Subject name already exists"
- Subject not created
- Form remains with entered data

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

#### TC-ADMIN-003: Create Chapter Under Subject
**Test Case ID**: TC-ADMIN-003  
**Test Case Name**: Admin Creates Chapter Under Subject  
**Priority**: High  
**Preconditions**: Admin logged in, Subject exists

**Test Steps**:
1. Navigate to Chapters management
2. Select subject: "Physics"
3. Click "Add Chapter"
4. Enter name: "Mechanics"
5. Enter description: "Introduction to mechanics"
6. Enter materials: "Textbook chapter 1"
7. Set order: 1
8. Click "Save"

**Expected Result**: 
- Chapter created successfully
- Chapter appears in chapters list for Physics
- Chapter has 0 questions initially
- Success message displayed

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

#### TC-ADMIN-004: Create MCQ Question
**Test Case ID**: TC-ADMIN-004  
**Test Case Name**: Admin Creates MCQ Question  
**Priority**: High  
**Preconditions**: Admin logged in, Chapter exists

**Test Steps**:
1. Navigate to Questions management
2. Select stream → subject → chapter
3. Click "Add Question"
4. Enter question text: "What is the unit of force?"
5. Select type: "MCQ"
6. Enter options:
   - Option A: "Newton"
   - Option B: "Joule"
   - Option C: "Watt"
   - Option D: "Pascal"
7. Select correct answer: "Option A"
8. Select difficulty: "medium"
9. Click "Save"

**Expected Result**: 
- Question created successfully
- Question appears in questions list
- Options stored correctly
- Correct answer marked
- Question visible to students in that stream

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

#### TC-ADMIN-005: Create True/False Question
**Test Case ID**: TC-ADMIN-005  
**Test Case Name**: Admin Creates True/False Question  
**Priority**: High  
**Preconditions**: Admin logged in, Chapter exists

**Test Steps**:
1. Navigate to Questions management
2. Select stream → subject → chapter
3. Click "Add Question"
4. Enter question text: "Force equals mass times acceleration"
5. Select type: "True/False"
6. Select correct answer: "True"
7. Select difficulty: "hard"
8. Click "Save"

**Expected Result**: 
- Question created successfully
- Question appears in questions list
- Type stored as "tf"
- Correct answer stored
- Question visible to students

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

#### TC-ADMIN-006: Delete Subject (Cascade)
**Test Case ID**: TC-ADMIN-006  
**Test Case Name**: Admin Deletes Subject with Chapters and Questions  
**Priority**: High  
**Preconditions**: Subject exists with chapters and questions

**Test Steps**:
1. Navigate to Subjects management
2. Find subject with chapters
3. Click "Delete" on subject
4. Confirm deletion

**Expected Result**: 
- Subject deleted
- All chapters under subject deleted (cascade)
- All questions in those chapters deleted (cascade)
- Success message displayed
- Data integrity maintained

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

#### TC-ADMIN-007: Approve Center
**Test Case ID**: TC-ADMIN-007  
**Test Case Name**: Admin Approves Pending Center  
**Priority**: High  
**Preconditions**: Center exists with status "pending", Admin logged in

**Test Steps**:
1. Navigate to Centers management
2. Filter by "Pending" status
3. Click on a pending center
4. View center details
5. Click "Approve"

**Expected Result**: 
- Center status changes to "approve"
- Center can now login
- Success message displayed
- Center appears in "Approved" filter

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

#### TC-ADMIN-008: Block Center
**Test Case ID**: TC-ADMIN-008  
**Test Case Name**: Admin Blocks Approved Center  
**Priority**: Medium  
**Preconditions**: Center exists with status "approve", Admin logged in

**Test Steps**:
1. Navigate to Centers management
2. Find approved center
3. Click "Block"

**Expected Result**: 
- Center status changes to "blocked"
- Center cannot login
- Success message displayed
- Center appears in "Blocked" filter

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

### Center Features Test Cases

#### TC-CENTER-001: Create Course
**Test Case ID**: TC-CENTER-001  
**Test Case Name**: Center Creates New Course  
**Priority**: High  
**Preconditions**: Center logged in and approved

**Test Steps**:
1. Navigate to Courses page
2. Click "Add Course"
3. Enter title: "Advanced Mathematics"
4. Select subject: "Mathematics"
5. Enter description: "Comprehensive math course"
6. Enter start date: "2026-02-01"
7. Enter end date: "2026-05-01"
8. Enter teacher: "Dr. Ahmed"
9. Click "Save"

**Expected Result**: 
- Course created successfully
- Course status: "available"
- Course appears in courses list
- Course visible to students
- Success message displayed

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

#### TC-CENTER-002: Update Center Profile
**Test Case ID**: TC-CENTER-002  
**Test Case Name**: Center Updates Own Profile  
**Priority**: Medium  
**Preconditions**: Center logged in

**Test Steps**:
1. Navigate to Profile page
2. Update location: "Benghazi"
3. Update phone: "0923456789"
4. Update description: "Updated description"
5. Upload new image (valid PNG, <2MB)
6. Click "Save"

**Expected Result**: 
- Profile updated successfully
- New location saved
- New phone saved
- New description saved
- New image uploaded
- Old image deleted
- Success message displayed
- Updated info visible to students

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

#### TC-CENTER-003: Upload Invalid Image
**Test Case ID**: TC-CENTER-003  
**Test Case Name**: Center Uploads Invalid Image File  
**Priority**: Low  
**Preconditions**: Center logged in

**Test Steps**:
1. Navigate to Profile page
2. Try to upload file: "document.pdf" (not image)
3. Click "Save"

**Expected Result**: 
- Upload fails
- Error message: "Image must be PNG or JPG"
- Profile not updated
- Old image remains

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

#### TC-CENTER-004: Upload Image Too Large
**Test Case ID**: TC-CENTER-004  
**Test Case Name**: Center Uploads Image Exceeding Size Limit  
**Priority**: Low  
**Preconditions**: Center logged in

**Test Steps**:
1. Navigate to Profile page
2. Try to upload image: "large_image.jpg" (5MB, exceeds 2MB limit)
3. Click "Save"

**Expected Result**: 
- Upload fails
- Error message: "Image size must be less than 2MB"
- Profile not updated
- Old image remains

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

### Student Content Access Test Cases

#### TC-STUDENT-001: View Subjects Filtered by Stream
**Test Case ID**: TC-STUDENT-001  
**Test Case Name**: Student Views Subjects in Their Stream Only  
**Priority**: High  
**Preconditions**: Student logged in with stream "science"

**Test Steps**:
1. Navigate to Subjects page
2. View subjects list

**Expected Result**: 
- Only science stream subjects displayed
- Literature subjects not visible
- Subject cards show chapter counts
- Can click to view subject details

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

#### TC-STUDENT-002: Access Chapter Outside Stream
**Test Case ID**: TC-STUDENT-002  
**Test Case Name**: Student Attempts to Access Chapter Outside Their Stream  
**Priority**: High  
**Preconditions**: Student logged in with stream "science", Literature chapter exists

**Test Steps**:
1. Try to access literature chapter directly via URL
2. Make API request to `/api/student/chapters/{literature_chapter_id}`

**Expected Result**: 
- Request returns 403 Forbidden or 404 Not Found
- Error message displayed
- Chapter not accessible
- Security maintained

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

#### TC-STUDENT-003: Browse Centers
**Test Case ID**: TC-STUDENT-003  
**Test Case Name**: Student Browses Available Centers  
**Priority**: Medium  
**Preconditions**: Student logged in, Centers exist

**Test Steps**:
1. Navigate to Centers page
2. View centers list
3. Click on a center

**Expected Result**: 
- List of all approved centers displayed
- Each center shows: name, location, description
- Center details page shows full information
- Can view courses offered by center

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

### Security Test Cases

#### TC-SEC-001: Unauthorized Access to Admin Routes
**Test Case ID**: TC-SEC-001  
**Test Case Name**: Student Attempts to Access Admin Routes  
**Priority**: Critical  
**Preconditions**: Student logged in

**Test Steps**:
1. Student tries to access `/api/admin/subjects`
2. Makes API request with student token

**Expected Result**: 
- Request returns 403 Forbidden
- Error message: "Unauthorized"
- Access denied
- Security maintained

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

#### TC-SEC-002: SQL Injection Attempt
**Test Case ID**: TC-SEC-002  
**Test Case Name**: Attempt SQL Injection in Search Field  
**Priority**: Critical  
**Preconditions**: User logged in

**Test Steps**:
1. Navigate to search field
2. Enter: `'; DROP TABLE users; --`
3. Submit search

**Expected Result**: 
- Input sanitized
- No SQL executed
- Search treats input as literal string
- No database damage
- Error handled gracefully

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

#### TC-SEC-003: XSS Attack Attempt
**Test Case ID**: TC-SEC-003  
**Test Case Name**: Attempt XSS in Form Field  
**Priority**: Critical  
**Preconditions**: Admin logged in

**Test Steps**:
1. Navigate to "Add Question"
2. Enter question text: `<script>alert('XSS')</script>`
3. Submit form

**Expected Result**: 
- Input sanitized
- Script tags escaped
- No JavaScript executed
- Content stored safely
- Displayed as text, not executed

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

### Performance Test Cases

#### TC-PERF-001: Load Subjects with Many Chapters
**Test Case ID**: TC-PERF-001  
**Test Case Name**: Load Subject with 50+ Chapters  
**Priority**: Medium  
**Preconditions**: Subject exists with 50+ chapters

**Test Steps**:
1. Navigate to subject with many chapters
2. Measure page load time
3. Check API response time

**Expected Result**: 
- Page loads within 2 seconds
- API response time < 500ms
- Eager loading prevents N+1 queries
- Smooth user experience

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

#### TC-PERF-002: Create Quiz with Maximum Questions
**Test Case ID**: TC-PERF-002  
**Test Case Name**: Create Quiz with 50 Questions  
**Priority**: Medium  
**Preconditions**: Student logged in, enough questions available

**Test Steps**:
1. Create quiz with 50 questions
2. Measure creation time
3. Measure page load time

**Expected Result**: 
- Quiz created within 2 seconds
- Quiz view page loads within 3 seconds
- All 50 questions displayed
- Smooth navigation

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

### UI/UX Test Cases

#### TC-UI-001: Responsive Design on Mobile
**Test Case ID**: TC-UI-001  
**Test Case Name**: Platform Works on Mobile Devices  
**Priority**: High  
**Preconditions**: None

**Test Steps**:
1. Open platform on mobile device (375px width)
2. Navigate through pages
3. Test forms
4. Test quiz interface

**Expected Result**: 
- Layout adapts to mobile screen
- Navigation menu works
- Forms are usable
- Quiz interface functional
- No horizontal scrolling
- Touch targets adequate size

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

#### TC-UI-002: Toast Notifications
**Test Case ID**: TC-UI-002  
**Test Case Name**: Toast Notifications Display Correctly  
**Priority**: Medium  
**Preconditions**: User logged in

**Test Steps**:
1. Perform action that triggers success toast
2. Perform action that triggers error toast
3. Observe toast behavior

**Expected Result**: 
- Success toast appears (green)
- Error toast appears (red)
- Toasts auto-dismiss after 3 seconds
- Toasts slide in from side
- Multiple toasts stack correctly

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

#### TC-UI-003: Loading States
**Test Case ID**: TC-UI-003  
**Test Case Name**: Loading States Display During API Calls  
**Priority**: Medium  
**Preconditions**: User logged in

**Test Steps**:
1. Navigate to page that loads data
2. Observe loading state
3. Wait for data to load

**Expected Result**: 
- Skeleton screen or spinner displayed
- Loading state disappears when data loads
- No blank screen during loading
- Smooth transition

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

#### TC-UI-004: Empty States
**Test Case ID**: TC-UI-004  
**Test Case Name**: Empty States Display When No Data  
**Priority**: Low  
**Preconditions**: User logged in, no data exists

**Test Steps**:
1. Navigate to page with no data (e.g., no courses)
2. Observe empty state

**Expected Result**: 
- Friendly illustration displayed
- Helpful message shown
- Action button to add content (if applicable)
- Not just blank page

**Actual Result**: [To be filled during testing]  
**Status**: [Pass/Fail]

---

## API Endpoints Reference

### Authentication Endpoints

#### General Authentication
- `POST /api/login` - General login (all roles)
- `POST /api/logout` - Logout (requires auth)

#### Student Authentication
- `POST /api/student/register` - Student registration
- `POST /api/student/login` - Student login

#### Center Authentication
- `POST /api/center/register` - Center registration
- `POST /api/center/login` - Center login

---

### Student Endpoints (Protected: auth:sanctum, student)

#### Profile
- `GET /api/student/profile` - Get student profile
- `PUT /api/student/profile` - Update student profile

#### Subjects & Chapters
- `GET /api/student/subjects` - Get subjects (filtered by stream)
- `GET /api/student/subjects/{id}` - Get subject with chapters
- `GET /api/student/chapters` - Get chapters (filtered by stream)
- `GET /api/student/chapters/{id}` - Get chapter with questions

#### Quizzes
- `POST /api/student/quizzes` - Create quiz
- `GET /api/student/quizzes/{id}` - Get quiz details
- `POST /api/student/quizzes/{id}/submit` - Submit quiz
- `DELETE /api/student/quizzes/{id}` - Delete quiz

#### Results
- `GET /api/student/results` - Get all results
- `GET /api/student/results/{id}` - Get result details

#### Centers & Courses
- `GET /api/student/centers` - Get all centers
- `GET /api/student/centers/{id}` - Get center details
- `GET /api/student/courses` - Get all courses
- `GET /api/student/courses/{id}` - Get course details

---

### Admin Endpoints (Protected: auth:sanctum, admin)

#### Students Management
- `GET /api/admin/students` - List all students
- `GET /api/admin/students/{id}` - Get student details
- `PUT /api/admin/students/{id}` - Update student
- `DELETE /api/admin/students/{id}` - Delete student

#### Centers Management
- `GET /api/admin/centers` - List all centers
- `GET /api/admin/centers/{id}` - Get center details
- `PUT /api/admin/centers/{id}` - Update center
- `DELETE /api/admin/centers/{id}` - Delete center
- `POST /api/admin/centers/{id}/approve` - Approve center
- `POST /api/admin/centers/{id}/block` - Block center

#### Subjects Management
- `GET /api/admin/subjects` - List all subjects
- `POST /api/admin/subjects` - Create subject
- `GET /api/admin/subjects/{id}` - Get subject details
- `PUT /api/admin/subjects/{id}` - Update subject
- `DELETE /api/admin/subjects/{id}` - Delete subject

#### Chapters Management
- `GET /api/admin/subjects/{subjectId}/chapters` - List chapters
- `POST /api/admin/subjects/{subjectId}/chapters` - Create chapter
- `GET /api/admin/subjects/{subjectId}/chapters/{chapterId}` - Get chapter
- `PUT /api/admin/subjects/{subjectId}/chapters/{chapterId}` - Update chapter
- `DELETE /api/admin/subjects/{subjectId}/chapters/{chapterId}` - Delete chapter

#### Questions Management
- `GET /api/admin/subjects/{subjectId}/chapters/{chapterId}/questions` - List questions
- `POST /api/admin/subjects/{subjectId}/chapters/{chapterId}/questions` - Create question
- `GET /api/admin/questions/{id}` - Get question details
- `PUT /api/admin/subjects/{subjectId}/chapters/{chapterId}/questions/{questionId}` - Update question
- `DELETE /api/admin/subjects/{subjectId}/chapters/{chapterId}/questions/{questionId}` - Delete question

---

### Center Endpoints (Protected: auth:sanctum, center)

#### Profile
- `GET /api/center/profile` - Get center profile
- `PUT /api/center/profile` - Update center profile

#### Courses Management
- `GET /api/center/courses` - List all courses (own)
- `POST /api/center/courses` - Create course
- `GET /api/center/courses/{id}` - Get course details
- `PUT /api/center/courses/{id}` - Update course
- `DELETE /api/center/courses/{id}` - Delete course

---

## Data Models & Relationships

### Core Entities

#### User
- `id` (primary key)
- `name`
- `username` (unique)
- `password` (hashed)
- `role` (student, center, admin)
- `status` (pending, approve, blocked)
- `timestamps`

**Relationships**:
- `hasOne(Student)`
- `hasOne(Center)`

---

#### Student
- `id` (primary key)
- `user_id` (foreign key → users)
- `email` (unique)
- `stream_id` (foreign key → streams)
- `timestamps`

**Relationships**:
- `belongsTo(User)`
- `belongsTo(Stream)`
- `hasMany(Quiz)`
- `hasMany(Result)`

---

#### Center
- `id` (primary key)
- `user_id` (foreign key → users)
- `description`
- `location`
- `phone_number`
- `img_url`
- `timestamps`

**Relationships**:
- `belongsTo(User)`
- `hasMany(Course)`

---

#### Stream
- `id` (primary key)
- `name` (science, literature)
- `timestamps`

**Relationships**:
- `hasMany(Student)`
- `hasMany(Subject)`

---

#### Subject
- `id` (primary key)
- `name`
- `stream_id` (foreign key → streams, nullable)
- `timestamps`

**Relationships**:
- `belongsTo(Stream)` (nullable)
- `hasMany(Chapter)`
- `hasMany(Course)`

---

#### Chapter
- `id` (primary key)
- `subject_id` (foreign key → subjects)
- `name`
- `description`
- `materials`
- `order`
- `timestamps`

**Relationships**:
- `belongsTo(Subject)`
- `hasMany(Question)`

---

#### Question
- `id` (primary key)
- `chapter_id` (foreign key → chapters)
- `question_text`
- `question_type` (mcq, tf)
- `level` (medium, hard)
- `options` (JSON array)
- `correct_option`
- `timestamps`

**Relationships**:
- `belongsTo(Chapter)`
- `belongsToMany(Quiz)` (via quiz_questions)
- `hasMany(ResultDetail)`

---

#### Quiz
- `id` (primary key)
- `student_id` (foreign key → students)
- `chapters` (JSON array)
- `num_of_questions`
- `level` (medium, hard)
- `status` (in_progress, submitted)
- `timestamps`

**Relationships**:
- `belongsTo(Student)`
- `belongsToMany(Question)` (via quiz_questions)
- `hasOne(Result)`

---

#### QuizQuestion (Pivot Table)
- `id` (primary key)
- `quiz_id` (foreign key → quizzes)
- `question_id` (foreign key → questions)
- `order`
- `timestamps`

---

#### Result
- `id` (primary key)
- `quiz_id` (foreign key → quizzes)
- `student_id` (foreign key → students)
- `score`
- `completed_at`
- `meta` (JSON)
- `timestamps`

**Relationships**:
- `belongsTo(Quiz)`
- `belongsTo(Student)`
- `hasMany(ResultDetail)`

---

#### ResultDetail
- `id` (primary key)
- `result_id` (foreign key → results)
- `question_id` (foreign key → questions)
- `student_answer`
- `is_correct` (boolean)
- `timestamps`

**Relationships**:
- `belongsTo(Result)`
- `belongsTo(Question)`

---

#### Course
- `id` (primary key)
- `center_id` (foreign key → centers)
- `subject_id` (foreign key → subjects)
- `title`
- `description`
- `start_date`
- `end_date`
- `teacher`
- `status` (available, done)
- `timestamps`

**Relationships**:
- `belongsTo(Center)`
- `belongsTo(Subject)`

---

### Relationship Diagram

```
User
├── Student (1:1)
│   ├── Stream (many:1)
│   ├── Quiz (1:many)
│   └── Result (1:many)
│
└── Center (1:1)
    └── Course (1:many)
        └── Subject (many:1)

Stream
└── Subject (1:many)
    └── Chapter (1:many)
        └── Question (1:many)
            ├── Quiz (many:many via QuizQuestion)
            └── ResultDetail (1:many)

Quiz
├── Student (many:1)
├── Question (many:many via QuizQuestion)
└── Result (1:1)
    └── ResultDetail (1:many)
        └── Question (many:1)
```

---

## Database Schema

The following section documents the actual database schema as defined by Laravel migrations. Column types follow Laravel/MySQL conventions.

### Schema Overview

| Table | Purpose |
|-------|---------|
| `users` | Base auth; roles: admin, student, center |
| `streams` | Science / Literature streams |
| `subjects` | Subjects per stream |
| `chapters` | Chapters per subject |
| `questions` | MCQ/TF questions per chapter |
| `students` | Student profile (user_id, stream_id, email) |
| `centers` | Center profile (user_id, location, etc.) |
| `courses` | Center courses (center_id, subject_id) |
| `quizzes` | Student-generated quizzes |
| `quiz_questions` | Quiz–question pivot (quiz_id, question_id, order) |
| `results` | Quiz submission (quiz_id, student_id, score) |
| `result_details` | Per-question answers in a result |
| `personal_access_tokens` | Sanctum API tokens |
| `password_reset_tokens` | Password reset tokens |
| `sessions` | Web sessions |
| `cache` | Laravel cache |
| `cache_locks` | Laravel cache locks |
| `jobs` | Laravel queue jobs |
| `job_batches` | Laravel job batches |
| `failed_jobs` | Laravel failed queue jobs |

---

### Core Application Tables

#### `users`

| Column | Type | Nullable | Default | Constraints / Notes |
|--------|------|----------|---------|----------------------|
| `id` | bigint unsigned | NO | — | PRIMARY KEY, AUTO_INCREMENT |
| `name` | varchar(255) | NO | — | |
| `username` | varchar(255) | NO | — | UNIQUE |
| `password` | varchar(255) | NO | — | |
| `role` | enum('admin','student','center') | NO | — | |
| `status` | enum('pending','approve','blocked') | NO | `'approve'` | |
| `remember_token` | varchar(100) | YES | — | |
| `created_at` | timestamp | YES | — | |
| `updated_at` | timestamp | YES | — | |

---

#### `streams`

| Column | Type | Nullable | Default | Constraints / Notes |
|--------|------|----------|---------|----------------------|
| `id` | bigint unsigned | NO | — | PRIMARY KEY, AUTO_INCREMENT |
| `name` | varchar(255) | NO | — | UNIQUE ('science', 'literature') |
| `description` | text | YES | — | |
| `created_at` | timestamp | YES | — | |
| `updated_at` | timestamp | YES | — | |

---

#### `subjects`

| Column | Type | Nullable | Default | Constraints / Notes |
|--------|------|----------|---------|----------------------|
| `id` | bigint unsigned | NO | — | PRIMARY KEY, AUTO_INCREMENT |
| `name` | varchar(255) | NO | — | UNIQUE |
| `stream_id` | bigint unsigned | NO | — | FK → `streams.id` ON DELETE CASCADE |
| `created_at` | timestamp | YES | — | |
| `updated_at` | timestamp | YES | — | |

---

#### `chapters`

| Column | Type | Nullable | Default | Constraints / Notes |
|--------|------|----------|---------|----------------------|
| `id` | bigint unsigned | NO | — | PRIMARY KEY, AUTO_INCREMENT |
| `subject_id` | int | NO | — | References `subjects.id` |
| `order` | int | NO | — | Display order |
| `title` | varchar(255) | NO | — | UNIQUE |
| `description` | text | NO | — | |
| `videoUrl` | varchar(255) | YES | — | |
| `created_at` | timestamp | YES | — | |
| `updated_at` | timestamp | YES | — | |

---

#### `questions`

| Column | Type | Nullable | Default | Constraints / Notes |
|--------|------|----------|---------|----------------------|
| `id` | bigint unsigned | NO | — | PRIMARY KEY, AUTO_INCREMENT |
| `chapter_id` | int | NO | — | References `chapters.id` |
| `question_text` | text | NO | — | |
| `question_type` | enum('mcq','tf') | NO | — | |
| `level` | enum('medium','hard') | NO | `'medium'` | |
| `options` | json | NO | — | e.g. `["A","B","C","D"]` or `["True","False"]` |
| `correct_option` | varchar(255) | NO | — | Must match one of `options` |
| `created_at` | timestamp | YES | — | |
| `updated_at` | timestamp | YES | — | |

---

#### `students`

| Column | Type | Nullable | Default | Constraints / Notes |
|--------|------|----------|---------|----------------------|
| `id` | bigint unsigned | NO | — | PRIMARY KEY, AUTO_INCREMENT |
| `user_id` | bigint unsigned | NO | — | FK → `users.id` ON DELETE CASCADE |
| `email` | varchar(255) | NO | — | UNIQUE |
| `city` | varchar(255) | NO | `'Benghazi'` | |
| `school_name` | varchar(255) | YES | — | |
| `phone_number` | varchar(255) | YES | — | UNIQUE |
| `stream_id` | bigint unsigned | NO | — | FK → `streams.id` ON DELETE RESTRICT |
| `created_at` | timestamp | YES | — | |
| `updated_at` | timestamp | YES | — | |

---

#### `centers`

| Column | Type | Nullable | Default | Constraints / Notes |
|--------|------|----------|---------|----------------------|
| `id` | bigint unsigned | NO | — | PRIMARY KEY, AUTO_INCREMENT |
| `user_id` | bigint unsigned | NO | — | FK → `users.id` ON DELETE CASCADE |
| `description` | text | YES | — | |
| `location` | varchar(255) | NO | — | |
| `phone_number` | varchar(255) | NO | — | |
| `img_url` | varchar(255) | YES | — | |
| `created_at` | timestamp | YES | — | |
| `updated_at` | timestamp | YES | — | |

---

#### `courses`

| Column | Type | Nullable | Default | Constraints / Notes |
|--------|------|----------|---------|----------------------|
| `id` | bigint unsigned | NO | — | PRIMARY KEY, AUTO_INCREMENT |
| `subject_id` | int | NO | — | References `subjects.id` |
| `center_id` | int | NO | — | References `centers.id` |
| `title` | varchar(255) | NO | — | |
| `description` | text | YES | — | |
| `teacher` | varchar(255) | NO | — | |
| `start_date` | date | NO | — | |
| `end_date` | date | YES | — | |
| `status` | enum('available','done') | NO | — | |
| `created_at` | timestamp | YES | — | |
| `updated_at` | timestamp | YES | — | |

---

#### `quizzes`

| Column | Type | Nullable | Default | Constraints / Notes |
|--------|------|----------|---------|----------------------|
| `id` | bigint unsigned | NO | — | PRIMARY KEY, AUTO_INCREMENT |
| `student_id` | int | NO | — | References `students.id` |
| `chapters` | json | NO | — | Array of chapter IDs |
| `num_of_questions` | int | NO | — | |
| `level` | enum('medium','hard') | NO | `'medium'` | |
| `status` | enum('in_progress','submitted') | NO | `'in_progress'` | |
| `created_at` | timestamp | YES | — | |
| `updated_at` | timestamp | YES | — | |

---

#### `quiz_questions`

| Column | Type | Nullable | Default | Constraints / Notes |
|--------|------|----------|---------|----------------------|
| `id` | bigint unsigned | NO | — | PRIMARY KEY, AUTO_INCREMENT |
| `quiz_id` | int | NO | — | References `quizzes.id` |
| `question_id` | varchar(255) | NO | — | References `questions.id` (stored as string) |
| `order` | int | NO | — | Question order in quiz |
| `created_at` | timestamp | YES | — | |
| `updated_at` | timestamp | YES | — | |

---

#### `results`

| Column | Type | Nullable | Default | Constraints / Notes |
|--------|------|----------|---------|----------------------|
| `id` | bigint unsigned | NO | — | PRIMARY KEY, AUTO_INCREMENT |
| `quiz_id` | int | NO | — | FK → `quizzes.id` ON DELETE CASCADE |
| `student_id` | int | NO | — | FK → `students.id` ON DELETE CASCADE |
| `score` | double | NO | — | |
| `completed_at` | datetime | YES | — | |
| `meta` | json | YES | — | |
| `created_at` | timestamp | YES | — | |
| `updated_at` | timestamp | YES | — | |

---

#### `result_details`

| Column | Type | Nullable | Default | Constraints / Notes |
|--------|------|----------|---------|----------------------|
| `id` | bigint unsigned | NO | — | PRIMARY KEY, AUTO_INCREMENT |
| `result_id` | int | NO | — | References `results.id` |
| `question_id` | int | NO | — | References `questions.id` |
| `student_answer` | varchar(255) | NO | — | |
| `is_correct` | boolean | NO | `false` | |
| `feedback` | varchar(255) | YES | — | |
| `question_snapshot` | json | NO | — | Snapshot of question at submission |
| `created_at` | timestamp | YES | — | |
| `updated_at` | timestamp | YES | — | |

---

### Authentication & Framework Tables

#### `personal_access_tokens` (Laravel Sanctum)

| Column | Type | Nullable | Default | Constraints / Notes |
|--------|------|----------|---------|----------------------|
| `id` | bigint unsigned | NO | — | PRIMARY KEY, AUTO_INCREMENT |
| `tokenable_type` | varchar(255) | NO | — | Polymorphic (e.g. `App\Models\User`) |
| `tokenable_id` | bigint unsigned | NO | — | Polymorphic ID |
| `name` | text | NO | — | Token name |
| `token` | varchar(64) | NO | — | UNIQUE, hashed |
| `abilities` | text | YES | — | |
| `last_used_at` | timestamp | YES | — | |
| `expires_at` | timestamp | YES | — | INDEX |
| `created_at` | timestamp | YES | — | |
| `updated_at` | timestamp | YES | — | |

---

#### `password_reset_tokens`

| Column | Type | Nullable | Default | Constraints / Notes |
|--------|------|----------|---------|----------------------|
| `email` | varchar(255) | NO | — | PRIMARY KEY |
| `token` | varchar(255) | NO | — | |
| `created_at` | timestamp | YES | — | |

---

#### `sessions`

| Column | Type | Nullable | Default | Constraints / Notes |
|--------|------|----------|---------|----------------------|
| `id` | varchar(255) | NO | — | PRIMARY KEY |
| `user_id` | bigint unsigned | YES | — | FK → `users.id`, INDEX |
| `ip_address` | varchar(45) | YES | — | |
| `user_agent` | text | YES | — | |
| `payload` | longtext | NO | — | |
| `last_activity` | int | NO | — | INDEX |

---

#### `cache`

| Column | Type | Nullable | Default | Constraints / Notes |
|--------|------|----------|---------|----------------------|
| `key` | varchar(255) | NO | — | PRIMARY KEY |
| `value` | mediumtext | NO | — | |
| `expiration` | int | NO | — | |

---

#### `cache_locks`

| Column | Type | Nullable | Default | Constraints / Notes |
|--------|------|----------|---------|----------------------|
| `key` | varchar(255) | NO | — | PRIMARY KEY |
| `owner` | varchar(255) | NO | — | |
| `expiration` | int | NO | — | |

---

#### `jobs`

| Column | Type | Nullable | Default | Constraints / Notes |
|--------|------|----------|---------|----------------------|
| `id` | bigint unsigned | NO | — | PRIMARY KEY, AUTO_INCREMENT |
| `queue` | varchar(255) | NO | — | INDEX |
| `payload` | longtext | NO | — | |
| `attempts` | tinyint unsigned | NO | — | |
| `reserved_at` | int unsigned | YES | — | |
| `available_at` | int unsigned | NO | — | |
| `created_at` | int unsigned | NO | — | |

---

#### `job_batches`

| Column | Type | Nullable | Default | Constraints / Notes |
|--------|------|----------|---------|----------------------|
| `id` | varchar(255) | NO | — | PRIMARY KEY |
| `name` | varchar(255) | NO | — | |
| `total_jobs` | int | NO | — | |
| `pending_jobs` | int | NO | — | |
| `failed_jobs` | int | NO | — | |
| `failed_job_ids` | longtext | NO | — | |
| `options` | mediumtext | YES | — | |
| `cancelled_at` | int | YES | — | |
| `created_at` | int | NO | — | |
| `finished_at` | int | YES | — | |

---

#### `failed_jobs`

| Column | Type | Nullable | Default | Constraints / Notes |
|--------|------|----------|---------|----------------------|
| `id` | bigint unsigned | NO | — | PRIMARY KEY, AUTO_INCREMENT |
| `uuid` | varchar(255) | NO | — | UNIQUE |
| `connection` | text | NO | — | |
| `queue` | text | NO | — | |
| `payload` | longtext | NO | — | |
| `exception` | longtext | NO | — | |
| `failed_at` | timestamp | NO | CURRENT | |

---

### Foreign Key Summary

| Child Table | Column | References | On Delete |
|-------------|--------|------------|-----------|
| `subjects` | `stream_id` | `streams.id` | CASCADE |
| `chapters` | `subject_id` | `subjects.id` | — |
| `questions` | `chapter_id` | `chapters.id` | — |
| `students` | `user_id` | `users.id` | CASCADE |
| `students` | `stream_id` | `streams.id` | RESTRICT |
| `centers` | `user_id` | `users.id` | CASCADE |
| `courses` | `subject_id` | `subjects.id` | — |
| `courses` | `center_id` | `centers.id` | — |
| `quizzes` | `student_id` | `students.id` | — |
| `quiz_questions` | `quiz_id` | `quizzes.id` | — |
| `quiz_questions` | `question_id` | `questions.id` | — |
| `results` | `quiz_id` | `quizzes.id` | CASCADE |
| `results` | `student_id` | `students.id` | CASCADE |
| `result_details` | `result_id` | `results.id` | — |
| `result_details` | `question_id` | `questions.id` | — |
| `sessions` | `user_id` | `users.id` | — |

---

### Entity-Relationship Diagram (Schema)

```
                    ┌─────────────┐
                    │   streams   │
                    ├─────────────┤
                    │ id (PK)     │
                    │ name (UQ)   │
                    └──────┬──────┘
                           │
           ┌───────────────┼───────────────┐
           │               │               │
           ▼               ▼               │
    ┌─────────────┐ ┌─────────────┐        │
    │  subjects   │ │  students   │        │
    ├─────────────┤ ├─────────────┤        │
    │ id (PK)     │ │ id (PK)     │        │
    │ name (UQ)   │ │ user_id(FK) │◄───────┼──┐
    │ stream_id   │─┘ │ email (UQ)  │        │  │
    └──────┬──────┘   │ stream_id   │────────┘  │
           │          └──────┬──────┘           │
           │                 │                  │
           ▼                 │                  │
    ┌─────────────┐          │                  │
    │  chapters   │          │                  │
    ├─────────────┤          │                  │
    │ id (PK)     │          │                  │
    │ subject_id  │          │                  │
    │ order       │          │                  │
    │ title (UQ)  │          │                  │
    └──────┬──────┘          │                  │
           │                 │                  │
           ▼                 │                  │
    ┌─────────────┐          │                  │
    │  questions  │          │                  │
    ├─────────────┤          │                  │
    │ id (PK)     │          │                  │
    │ chapter_id  │          │                  │
    │ question_   │          │                  │
    │   type      │          │                  │
    │ level       │          │                  │
    │ options     │          │                  │
    │ correct_    │          │                  │
    │   option    │          │                  │
    └──────┬──────┘          │                  │
           │                 │                  │
           │    ┌────────────┴────────────┐     │
           │    │                         │     │
           │    ▼                         ▼     │
           │  ┌─────────────┐      ┌──────────┐ │
           └─►│quiz_questions│      │  quizzes │ │
              ├─────────────┤      ├──────────┤ │
              │ quiz_id     │◄─────│ id (PK)  │ │
              │ question_id │      │ student_id│─┘
              │ order       │      │ chapters │
              └─────────────┘      │ status   │
                                   └────┬─────┘
                                        │
                                        ▼
                                   ┌──────────┐      ┌──────────────┐
                                   │ results  │─────►│result_details│
                                   ├──────────┤      ├──────────────┤
                                   │ id (PK)  │      │ result_id    │
                                   │ quiz_id  │      │ question_id  │
                                   │ student_ │      │ student_     │
                                   │   id     │      │   answer     │
                                   │ score    │      │ is_correct   │
                                   └──────────┘      └──────────────┘

┌─────────────┐       ┌─────────────┐       ┌─────────────┐
│   users     │       │  centers    │       │   courses   │
├─────────────┤       ├─────────────┤       ├─────────────┤
│ id (PK)     │◄──────│ user_id(FK) │       │ id (PK)     │
│ username(UQ)│       │ location    │◄──────│ center_id   │
│ role        │       │ phone_number│       │ subject_id  │─►subjects
│ status      │       └──────┬──────┘       │ title       │
└──────┬──────┘              │              │ start_date  │
       │                     │              │ end_date    │
       │                     └──────────────│ status      │
       │                                    └─────────────┘
       │
       └───────────────────────────────────────────────────► students
```

---

### Indexes (Explicit)

- `users.username` — UNIQUE  
- `streams.name` — UNIQUE  
- `subjects.name` — UNIQUE  
- `subjects.stream_id` — FK index  
- `chapters.title` — UNIQUE  
- `students.email` — UNIQUE  
- `students.phone_number` — UNIQUE  
- `students.user_id` — FK index  
- `students.stream_id` — FK index  
- `centers.user_id` — FK index  
- `personal_access_tokens.token` — UNIQUE  
- `personal_access_tokens.expires_at` — INDEX  
- `personal_access_tokens` — (tokenable_type, tokenable_id) via morphs  
- `sessions.user_id` — INDEX  
- `sessions.last_activity` — INDEX  

---

### Schema as SQL (MySQL)

Run the following SQL to create the Rafiq Platform schema. Table order respects foreign key dependencies. Replace `rafiq_platform` with your database name.

```sql
-- Rafiq Platform - Database Schema (MySQL)
-- Generated from Laravel migrations. Run in dependency order.

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- -----------------------------------------------------------------------
-- Base & Auth
-- -----------------------------------------------------------------------

CREATE TABLE `users` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `username` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','student','center') NOT NULL,
  `status` enum('pending','approve','blocked') NOT NULL DEFAULT 'approve',
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_username_unique` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `sessions` (
  `id` varchar(255) NOT NULL,
  `user_id` bigint unsigned DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text,
  `payload` longtext NOT NULL,
  `last_activity` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `sessions_user_id_index` (`user_id`),
  KEY `sessions_last_activity_index` (`last_activity`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `personal_access_tokens` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `tokenable_type` varchar(255) NOT NULL,
  `tokenable_id` bigint unsigned NOT NULL,
  `name` varchar(255) NOT NULL,
  `token` varchar(64) NOT NULL,
  `abilities` text,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`),
  KEY `personal_access_tokens_expires_at_index` (`expires_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------
-- Streams & Content
-- -----------------------------------------------------------------------

CREATE TABLE `streams` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `description` text,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `streams_name_unique` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `subjects` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `stream_id` bigint unsigned NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `subjects_name_unique` (`name`),
  KEY `subjects_stream_id_foreign` (`stream_id`),
  CONSTRAINT `subjects_stream_id_foreign` FOREIGN KEY (`stream_id`) REFERENCES `streams` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `chapters` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `subject_id` int NOT NULL,
  `order` int NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `videoUrl` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `chapters_title_unique` (`title`),
  KEY `chapters_subject_id_index` (`subject_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `questions` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `chapter_id` int NOT NULL,
  `question_text` text NOT NULL,
  `question_type` enum('mcq','tf') NOT NULL,
  `level` enum('medium','hard') NOT NULL DEFAULT 'medium',
  `options` json NOT NULL,
  `correct_option` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `questions_chapter_id_index` (`chapter_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------
-- Users extended (students, centers)
-- -----------------------------------------------------------------------

CREATE TABLE `students` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint unsigned NOT NULL,
  `email` varchar(255) NOT NULL,
  `city` varchar(255) NOT NULL DEFAULT 'Benghazi',
  `school_name` varchar(255) DEFAULT NULL,
  `phone_number` varchar(255) DEFAULT NULL,
  `stream_id` bigint unsigned NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `students_email_unique` (`email`),
  UNIQUE KEY `students_phone_number_unique` (`phone_number`),
  KEY `students_user_id_foreign` (`user_id`),
  KEY `students_stream_id_foreign` (`stream_id`),
  CONSTRAINT `students_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `students_stream_id_foreign` FOREIGN KEY (`stream_id`) REFERENCES `streams` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `centers` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint unsigned NOT NULL,
  `description` text,
  `location` varchar(255) NOT NULL,
  `phone_number` varchar(255) NOT NULL,
  `img_url` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `centers_user_id_foreign` (`user_id`),
  CONSTRAINT `centers_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------
-- Courses
-- -----------------------------------------------------------------------

CREATE TABLE `courses` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `subject_id` int NOT NULL,
  `center_id` int NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` text,
  `teacher` varchar(255) NOT NULL,
  `start_date` date NOT NULL,
  `end_date` date DEFAULT NULL,
  `status` enum('available','done') NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `courses_subject_id_index` (`subject_id`),
  KEY `courses_center_id_index` (`center_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------
-- Quizzes & Results
-- -----------------------------------------------------------------------

CREATE TABLE `quizzes` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `student_id` int NOT NULL,
  `chapters` json NOT NULL,
  `num_of_questions` int NOT NULL,
  `level` enum('medium','hard') NOT NULL DEFAULT 'medium',
  `status` enum('in_progress','submitted') NOT NULL DEFAULT 'in_progress',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `quizzes_student_id_index` (`student_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `quiz_questions` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `quiz_id` int NOT NULL,
  `question_id` bigint unsigned NOT NULL,
  `order` int NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `quiz_questions_quiz_id_index` (`quiz_id`),
  KEY `quiz_questions_question_id_index` (`question_id`),
  CONSTRAINT `quiz_questions_quiz_id_foreign` FOREIGN KEY (`quiz_id`) REFERENCES `quizzes` (`id`) ON DELETE CASCADE,
  CONSTRAINT `quiz_questions_question_id_foreign` FOREIGN KEY (`question_id`) REFERENCES `questions` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `results` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `quiz_id` int NOT NULL,
  `student_id` int NOT NULL,
  `score` double NOT NULL,
  `completed_at` datetime DEFAULT NULL,
  `meta` json DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `results_quiz_id_index` (`quiz_id`),
  KEY `results_student_id_index` (`student_id`),
  CONSTRAINT `results_quiz_id_foreign` FOREIGN KEY (`quiz_id`) REFERENCES `quizzes` (`id`) ON DELETE CASCADE,
  CONSTRAINT `results_student_id_foreign` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `result_details` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `result_id` int NOT NULL,
  `question_id` int NOT NULL,
  `student_answer` varchar(255) NOT NULL,
  `is_correct` tinyint(1) NOT NULL DEFAULT '0',
  `feedback` varchar(255) DEFAULT NULL,
  `question_snapshot` json NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `result_details_result_id_index` (`result_id`),
  KEY `result_details_question_id_index` (`question_id`),
  CONSTRAINT `result_details_result_id_foreign` FOREIGN KEY (`result_id`) REFERENCES `results` (`id`) ON DELETE CASCADE,
  CONSTRAINT `result_details_question_id_foreign` FOREIGN KEY (`question_id`) REFERENCES `questions` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------
-- Laravel cache & queue
-- -----------------------------------------------------------------------

CREATE TABLE `cache` (
  `key` varchar(255) NOT NULL,
  `value` mediumtext NOT NULL,
  `expiration` int NOT NULL,
  PRIMARY KEY (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `cache_locks` (
  `key` varchar(255) NOT NULL,
  `owner` varchar(255) NOT NULL,
  `expiration` int NOT NULL,
  PRIMARY KEY (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `jobs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `attempts` tinyint unsigned NOT NULL,
  `reserved_at` int unsigned DEFAULT NULL,
  `available_at` int unsigned NOT NULL,
  `created_at` int unsigned NOT NULL,
  PRIMARY KEY (`id`),
  KEY `jobs_queue_index` (`queue`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `job_batches` (
  `id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `total_jobs` int NOT NULL,
  `pending_jobs` int NOT NULL,
  `failed_jobs` int NOT NULL,
  `failed_job_ids` longtext NOT NULL,
  `options` mediumtext,
  `cancelled_at` int DEFAULT NULL,
  `created_at` int NOT NULL,
  `finished_at` int DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `failed_jobs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------
-- Optional: FK from sessions to users (Laravel typically does not add it)
-- -----------------------------------------------------------------------
-- ALTER TABLE `sessions` ADD CONSTRAINT `sessions_user_id_foreign`
--   FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

SET FOREIGN_KEY_CHECKS = 1;
```

**Usage**

1. Create a database: `CREATE DATABASE rafiq_platform CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`
2. Select it: `USE rafiq_platform;`
3. Paste and run the SQL above.

To **drop all tables** (destructive):

```sql
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS `result_details`;
DROP TABLE IF EXISTS `results`;
DROP TABLE IF EXISTS `quiz_questions`;
DROP TABLE IF EXISTS `quizzes`;
DROP TABLE IF EXISTS `questions`;
DROP TABLE IF EXISTS `chapters`;
DROP TABLE IF EXISTS `courses`;
DROP TABLE IF EXISTS `centers`;
DROP TABLE IF EXISTS `students`;
DROP TABLE IF EXISTS `subjects`;
DROP TABLE IF EXISTS `streams`;
DROP TABLE IF EXISTS `personal_access_tokens`;
DROP TABLE IF EXISTS `sessions`;
DROP TABLE IF EXISTS `password_reset_tokens`;
DROP TABLE IF EXISTS `users`;
DROP TABLE IF EXISTS `cache`;
DROP TABLE IF EXISTS `cache_locks`;
DROP TABLE IF EXISTS `jobs`;
DROP TABLE IF EXISTS `job_batches`;
DROP TABLE IF EXISTS `failed_jobs`;

SET FOREIGN_KEY_CHECKS = 1;
```

---

## Test Execution Summary Template

### Test Run Information
- **Date**: [Date]
- **Tester**: [Name]
- **Environment**: [Development/Staging/Production]
- **Build Version**: [Version]

### Test Results Summary
- **Total Test Cases**: [Number]
- **Passed**: [Number]
- **Failed**: [Number]
- **Blocked**: [Number]
- **Not Executed**: [Number]
- **Pass Rate**: [Percentage]%

### Failed Test Cases
[List of failed test cases with brief description]

### Blocked Test Cases
[List of blocked test cases with reason]

### Critical Issues Found
[List of critical issues]

### Recommendations
[Recommendations for fixes and improvements]

---

## Conclusion

This document provides comprehensive documentation of the Rafiq Platform, including:
- Complete user flows for all roles
- All features and capabilities
- Detailed use cases
- Comprehensive test cases covering all functionality
- API endpoints reference
- Data models and relationships
- Database schema (tables, columns, types, constraints, foreign keys, indexes)

This documentation serves as a reference for developers, testers, and stakeholders to understand the platform's functionality, test it thoroughly, and maintain it effectively.

---

**Document Version**: 1.0  
**Last Updated**: January 26, 2026  
**Maintained By**: Development Team
