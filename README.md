# Rafiq Platform

A comprehensive platform for Libyan high school students to prepare for final exams with organized past year questions and review materials.

## 📁 Project Structure

```
rafiq_platform/
│
├── apps/
│   ├── backend/          # Laravel 12 API
│   └── frontend/         # React Application
│
└── packages/             # Shared packages (types, utils, config)
```

## ✨ Features

- **Two Major Streams**: Science and Literature
- **Organized Content**: Subjects → Chapters → Past Exam Questions
- **Customized Quizzes**: Select chapters, difficulty, and number of questions
- **Results Analysis**: Detailed review of quiz results
- **Educational Centers**: Course listings and information
- **Three User Roles**: Student, Admin, Center

## 🚀 Quick Start

### Prerequisites

- **PHP** 8.2 or higher
- **Composer** 2.x
- **Node.js** 18.x or higher
- **MySQL** 8.0+ or **PostgreSQL** 14+
- **npm** 9.x or higher

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/sokaina-ak/rafiq_platform.git
   cd rafiq_platform
   ```

2. **Install all dependencies**
   ```bash
   npm run install:all
   ```

3. **Setup Backend**
   ```bash
   cd apps/backend
   cp .env.example .env
   php artisan key:generate
   php artisan migrate --seed
   ```

4. **Setup Frontend** (after initializing React)
   ```bash
   cd apps/frontend
   cp .env.example .env
   npm install
   ```

## 🛠️ Development

### Run Both Applications

```bash
npm run dev
```

This will start:
- **Backend API**: http://localhost:8000
- **Frontend App**: http://localhost:3000 (or 5173 for Vite)

### Run Separately

**Backend only:**
```bash
npm run dev:backend
# or
cd apps/backend && php artisan serve
```

**Frontend only:**
```bash
npm run dev:frontend
# or
cd apps/frontend && npm run dev
```

## 📝 Available Scripts

### Root Level

- `npm run dev` - Run both backend and frontend
- `npm run build` - Build frontend for production
- `npm run install:all` - Install all dependencies
- `npm run migrate` - Run database migrations
- `npm run migrate:fresh` - Fresh migration with seeding
- `npm run test` - Run backend tests
- `npm run lint` - Lint both backend and frontend

### Backend Specific

- `npm run install:backend` - Install Composer dependencies
- `npm run migrate` - Run migrations
- `npm run test:backend` - Run PHPUnit tests
- `npm run lint:backend` - Run Laravel Pint

### Frontend Specific

- `npm run install:frontend` - Install npm dependencies
- `npm run build:frontend` - Build for production
- `npm run test:frontend` - Run frontend tests
- `npm run lint:frontend` - Lint frontend code

## 🔧 Configuration

### Backend Environment Variables

Edit `apps/backend/.env`:

```env
APP_URL=http://localhost:8000
FRONTEND_URL=http://localhost:3000
SANCTUM_STATEFUL_DOMAINS=localhost,localhost:3000,localhost:5173

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_DATABASE=rafiq_platform
DB_USERNAME=root
DB_PASSWORD=
```

### Frontend Environment Variables

Edit `apps/frontend/.env`:

```env
VITE_API_URL=http://localhost:8000/api
```

## 🏗️ Tech Stack

### Backend (`apps/backend`)
- **Framework**: Laravel 12
- **Authentication**: Laravel Sanctum
- **Database**: MySQL/PostgreSQL
- **API**: RESTful API

### Frontend (`apps/frontend`)
- **Framework**: React
- **Build Tool**: Vite (recommended)
- **State Management**: (To be added)
- **HTTP Client**: Axios

## 👥 Roles & Permissions

### Student
- Review chapters and past questions
- Generate customized quizzes
- View results and detailed analysis
- Browse educational centers and courses

### Admin
- Manage subjects, chapters, and questions
- Approve/reject center registration requests
- View statistics and analytics
- Manage students and centers

### Center
- Create and manage courses
- Update profile information
- View course enrollments

## 📚 API Documentation

API endpoints are available at: `http://localhost:8000/api`

### Authentication
- `POST /api/student/register` - Student registration
- `POST /api/student/login` - Student login
- `POST /api/center/register` - Center registration
- `POST /api/center/login` - Center login

### Student Endpoints
- `GET /api/student/subjects` - Get subjects by stream
- `GET /api/student/chapters/{id}` - Get chapter with questions
- `POST /api/student/quizzes` - Create quiz
- `POST /api/student/quizzes/{id}/submit` - Submit quiz

See `apps/backend/routes/api.php` for complete API documentation.

## 🧪 Testing

```bash
# Backend tests
npm run test:backend

# Frontend tests
npm run test:frontend

# All tests
npm run test
```

## 📦 Deployment

### Backend Deployment

1. Set up web server (Apache/Nginx) pointing to `apps/backend/public`
2. Configure environment variables
3. Run migrations: `php artisan migrate --force`
4. Optimize: `php artisan config:cache && php artisan route:cache`

### Frontend Deployment

1. Build: `npm run build:frontend`
2. Deploy `apps/frontend/dist` to static hosting (Vercel, Netlify, etc.)
3. Update `VITE_API_URL` to production API URL

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Laravel Framework
- React Community
- All contributors

---

**Made with ❤️ for Libyan students**
