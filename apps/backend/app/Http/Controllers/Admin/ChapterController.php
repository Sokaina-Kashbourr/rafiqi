<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Chapter;
use App\Models\Subject;
use Illuminate\Database\QueryException;

class ChapterController extends Controller
{
    // Show all chapters for a subject
    public function index(string $subjectId)
    {
        $subject = Subject::with(['chapters' => function ($query) {
            $query->withCount('questions');
        }])->findOrFail($subjectId);

        return response()->json(['data' => ['chapters' => $subject->chapters]]);
    }

    // Show single chapter for a subject
    public function show(string $subjectId, string $chapterId)
    {
        $chapter = Chapter::where('id', $chapterId)->firstOrFail();

        return response()->json([
            'data' => $chapter]);
    }

    // Create chapter inside subject
    public function store(Request $request, string $subjectId)
    {
        $request->validate([
            'subject_id'  => 'sometimes|integer|exists:subjects,id',
            'order'       => 'required|integer',
            'title'       => 'required|string|max:255',
            'description' => 'nullable|string',
        ]);

        try {
            $chapter = Chapter::create([
                'subject_id' => $subjectId?? $request->subject_id,
                'title'      => $request->title,
                'order'    => $request->order,
                'description'      => $request->description,
            ]);

            return response()->json([
                'message' => 'Chapter created successfully',
                'data' => $chapter,
            ], 201);
        } catch (QueryException $e) {
            // Handle duplicate entry error
            if ($e->getCode() == 23000) {
                return response()->json([
                    'message' => 'A chapter with this title already exists in this subject. Please choose a different title.',
                ], 422);
            }
            throw $e;
        }
    }

    // Update chapter inside subject
    public function update(Request $request, string $subjectId, string $chapterId)
    {
        try {
            $data = $request->validate([
                'order'       => 'sometimes|integer',
                'title'       => 'sometimes|string|max:255',
                'description' => 'sometimes|nullable|string',
            ]);

            $chapter = Chapter::where('id', $chapterId)->firstOrFail();

            $chapter->update($data);
            return response()->json(['message'=>'chapter updated successfully' ,'data' => $chapter]);
        } catch (QueryException $e) {
            // Handle duplicate entry error
            if ($e->getCode() == 23000) {
                return response()->json([
                    'message' => 'A chapter with this title already exists in this subject. Please choose a different title.',
                ], 422);
            }
            throw $e;
        }
    }

    public function destroy(string $subjectId, string $chapterId)
    {
        $chapter = Chapter::where('subject_id', $subjectId)->where('id', $chapterId)->firstOrFail();
        $chapter->delete();

        return response()->json(['message' => 'Chapter deleted successfully']);
    }
}
