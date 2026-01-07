<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Models\Subject;
use Illuminate\Http\Request;

class SubjectController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $user = auth()->user();
        
        if (!$user->student) {
            return response()->json(['message' => 'Student profile not found'], 404);
        }
        
        $student = $user->student;
        $subjects = Subject::with('stream')
            ->where('stream_id', $student->stream_id)
            ->withCount('chapters')
            ->get();
        return response()->json($subjects);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $user = auth()->user();
        
        if (!$user->student) {
            return response()->json(['message' => 'Student profile not found'], 404);
        }
        
        $student = $user->student;
        $subject = Subject::with(['chapters', 'stream', 'courses.center'])->findOrFail($id);
        if ($subject->stream_id !== $student->stream_id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }
        return response()->json($subject);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
