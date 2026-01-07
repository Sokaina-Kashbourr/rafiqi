<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Models\Chapter;
use Illuminate\Http\Request;

class ChapterController extends Controller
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

        // Fetch all chapters that belong to subjects in the student's stream in a single query
        $chapters = Chapter::with('subject')
            ->whereHas('subject', function ($query) use ($student) {
                $query->where('stream_id', $student->stream_id);
            })
            ->get();

        return response()->json($chapters);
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
        $student = auth()->user()->student;
        $chapter = Chapter::with('subject', 'questions')->findOrFail($id);
        if ($chapter->subject->stream_id !== $student->stream_id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }
        return response()->json($chapter);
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
