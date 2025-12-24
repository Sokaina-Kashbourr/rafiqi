<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Chapter;
use App\Models\Subject;

class ChapterController extends Controller
{
    // Show all chapters for a subject
    public function index(string $subjectId)
    {
        $chapters = Subject::with('chapters')->findOrFail($subjectId);

        return response()->json(['data' => $chapters]);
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
            'video_url'   => 'nullable|url',
        ]);

        $chapter = Chapter::create([
            'subject_id' => $subjectId?? $request->subject_id,
            'title'      => $request->title,
            'order'    => $request->order,
            'description'      => $request->description,
            'video_url'    => $request->video_url,
        ]);

        return response()->json([
            'message' => 'Chapter created successfully',
            'data' => $chapter,
        ], 201);
    }

    // Update chapter inside subject
    public function update(Request $request, string $subjectId, string $chapterId)
    {

        $data = $request->validate([
            'order'       => 'sometimes|integer',
            'title'       => 'sometimes|string|max:255',
            'description' => 'sometimes|nullable|string',
            'video_url'   => 'sometimes|nullable|url',
        ]);

        $chapter = Chapter::where('id', $chapterId)->firstOrFail();

        $chapter->update($data);
        return response()->json(['message'=>'chapter updated successfully' ,'data' => $chapter]);
    }

    public function destroy(string $subjectId, string $chapterId)
    {
        $chapter = Chapter::where('subject_id', $subjectId)->where('id', $chapterId);
        $chapter->delete();

        return response()->json(['message' => 'Chapter deleted']);
    }
}
