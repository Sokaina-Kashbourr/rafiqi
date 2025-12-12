<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Admin\SubjectController as AdminSubjectController;
use App\Http\Controllers\Admin\ChapterController as AdminChapterController;
use App\Http\Controllers\Admin\CenterController as AdminCenterController;
use App\Http\Controllers\Admin\QuestionController as AdminQuestionController;
use App\Http\Controllers\Admin\StudentController as AdminStudentController;

use App\Http\Controllers\Student\ChapterController as StudentChapterController;
use App\Http\Controllers\Student\CenterController as StudentCenterController;
use App\Http\Controllers\Student\CourseController as StudentCourseController;




Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// Route::apiResource('students', AdminStudentController::class);
// Route::apiResource('centers', AdminCenterController::class);
// Route::apiResource('subjects', AdminSubjectController::class);
// Route::apiResource('/subjects/{subjectId}/chapters', AdminChapterController::class);
// Route::apiResource('/subjects/{subjectId}/chapters/{chapterId}/questions', AdminQuestionController::class);



Route::apiResource('centers', StudentCenterController::class);
Route::apiResource('chapters', StudentChapterController::class);
Route::apiResource('courses', StudentCourseController::class);
