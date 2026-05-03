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
        
        // Normalize questions options to ensure they're always arrays
        $chapterData = $chapter->toArray();
        if (isset($chapterData['questions']) && is_array($chapterData['questions'])) {
            $chapterData['questions'] = array_map(function($question) {
                $options = $question['options'] ?? null;
                $normalizedOptions = [];
                
                if ($options !== null) {
                    if (is_array($options)) {
                        $normalizedOptions = $options;
                    } elseif (is_string($options)) {
                        $decoded = json_decode($options, true);
                        $normalizedOptions = is_array($decoded) ? $decoded : [];
                    }
                }
                
                $question['options'] = $normalizedOptions;
                return $question;
            }, $chapterData['questions']);
        }
        
        return response()->json($chapterData);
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
