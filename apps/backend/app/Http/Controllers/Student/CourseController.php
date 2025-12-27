<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Course;

class CourseController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Course::with(['subject', 'center']);
        
        // Search functionality
        if ($request->has('search') && $request->search) {
            $searchTerm = $request->search;
            $query->where(function($q) use ($searchTerm) {
                $q->where('title', 'like', "%{$searchTerm}%")
                  ->orWhere('description', 'like', "%{$searchTerm}%")
                  ->orWhere('teacher', 'like', "%{$searchTerm}%")
                  ->orWhereHas('subject', function($subjectQuery) use ($searchTerm) {
                      $subjectQuery->where('name', 'like', "%{$searchTerm}%");
                  })
                  ->orWhereHas('center', function($centerQuery) use ($searchTerm) {
                      $centerQuery->whereHas('user', function($userQuery) use ($searchTerm) {
                          $userQuery->where('name', 'like', "%{$searchTerm}%");
                      });
                  });
            });
        }
        
        $courses = $query->get();
        return response()->json($courses, 200);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $course = Course::with(['subject', 'center'])->findOrFail($id);
        return response()->json($course, 200);
    }
    
}
