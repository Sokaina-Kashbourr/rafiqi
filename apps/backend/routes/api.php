<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\Student\AuthController as StudentAuth;
use App\Http\Controllers\Center\AuthController as CenterAuth;
use App\Http\Controllers\Student\QuizController;
use App\Http\Controllers\Admin\StudentController;
use App\Http\Controllers\Admin\CenterController;
use App\Http\Controllers\Center\CourseController;
use App\Http\Controllers\Admin\SubjectController;
use App\Http\Controllers\Admin\ChapterController;
use App\Http\Controllers\Admin\QuestionController;
use App\Http\Controllers\Center\ProfileController as CenterProfile;
use App\Http\Controllers\Student\CenterController as StudentCenter;
use App\Http\Controllers\Student\CourseController as StudentCourse;
use App\Http\Controllers\Student\SubjectController as StudentSubject;
use App\Http\Controllers\Student\ChapterController as StudentChapter;
use App\Http\Controllers\Student\ProfileController as StudentProfile;
use App\Http\Controllers\Student\ResultController;

// General Auth Routes
Route::post('/login', [AuthController::class, 'login']);
Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');

// Student Auth Routes
Route::prefix('student')->group(function () {
    Route::post('/register', [StudentAuth::class, 'register']);
    Route::post('/login', [StudentAuth::class, 'login']);
});

// Center Auth Routes
Route::prefix('center')->group(function () {
    Route::post('/register', [CenterAuth::class, 'register']);
    Route::post('/login', [CenterAuth::class, 'login']);
});

// Protected Routes

// Admin Routes
Route::middleware(['auth:sanctum', 'admin'])->prefix('admin')->group(function () {
    // Manage Students
    Route::get('/students', [StudentController::class, 'index']);
    Route::get('/students/{id}', [StudentController::class, 'show']);
    Route::put('/students/{id}', [StudentController::class, 'update']);
    Route::delete('/students/{id}', [StudentController::class, 'destroy']);

    // Manage Centers
    Route::get('/centers', [CenterController::class, 'index']);
    Route::get('/centers/{id}', [CenterController::class, 'show']);
    Route::put('/centers/{id}', [CenterController::class, 'update']);
    Route::delete('/centers/{id}', [CenterController::class, 'destroy']);
    Route::post('/centers/{id}/approve', [CenterController::class, 'approve']);
    Route::post('/centers/{id}/block', [CenterController::class, 'block']);

    // Manage Subjects
    Route::apiResource('/subjects', SubjectController::class);

    // Manage Chapters under Subjects
    Route::get('/subjects/{subjectId}/chapters', [ChapterController::class, 'index']);
    Route::post('/subjects/{subjectId}/chapters', [ChapterController::class, 'store']);
    Route::get('/subjects/{subjectId}/chapters/{chapterId}', [ChapterController::class, 'show']);
    Route::put('/subjects/{subjectId}/chapters/{chapterId}', [ChapterController::class, 'update']);
    Route::delete('/subjects/{subjectId}/chapters/{chapterId}', [ChapterController::class, 'destroy']);

    // Manage Questions under Chapters
    Route::get('/subjects/{subjectId}/chapters/{chapterId}/questions', [QuestionController::class, 'index']);
    Route::post('/subjects/{subjectId}/chapters/{chapterId}/questions', [QuestionController::class, 'store']);
    Route::get('/questions/{id}', [QuestionController::class, 'show']);
    Route::put('/subjects/{subjectId}/chapters/{chapterId}/questions/{questionId}', [QuestionController::class, 'update']);
    Route::delete('/subjects/{subjectId}/chapters/{chapterId}/questions/{questionId}', [QuestionController::class, 'destroy']);
});

// Center Routes
Route::middleware(['auth:sanctum', 'center'])->prefix('center')->group(function () {
    // Profile Management (self-service)
    Route::get('/profile', [CenterProfile::class, 'show']);
    Route::put('/profile', [CenterProfile::class, 'update']);
    
    // Get subjects for course creation
    Route::get('/subjects', [CenterProfile::class, 'getSubjects']);

    // Course Management
    Route::apiResource('/courses', CourseController::class);
});

// Student Routes
Route::middleware(['auth:sanctum', 'student'])->prefix('student')->group(function () {
    // Profile Management
    Route::get('/profile', [StudentProfile::class, 'show']);
    Route::put('/profile', [StudentProfile::class, 'update']);

    // View Centers
    Route::get('/centers', [StudentCenter::class, 'index']);
    Route::get('/centers/{id}', [StudentCenter::class, 'show']);

    // View Courses
    Route::get('/courses', [StudentCourse::class, 'index']);
    Route::get('/courses/{id}', [StudentCourse::class, 'show']);

    // View Subjects (filtered by stream)
    Route::get('/subjects', [StudentSubject::class, 'index']);
    Route::get('/subjects/{id}', [StudentSubject::class, 'show']);

    // View Chapters
    Route::get('/chapters', [StudentChapter::class, 'index']);
    Route::get('/chapters/{id}', [StudentChapter::class, 'show']);

    // Quiz
    Route::get('/quizzes/{id}', [QuizController::class, 'show']);
    Route::post('/quizzes', [QuizController::class, 'store']);
    Route::post('/quizzes/{quiz}/submit', [QuizController::class, 'submit']);
    Route::delete('/quizzes/{id}', [QuizController::class, 'destroy']);
    Route::delete('/quizzes/{quiz}', [QuizController::class, 'destroy']);

    // Results
    Route::get('/results', [ResultController::class, 'index']);
    Route::get('/results/{id}', [ResultController::class, 'show']);
});

