<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Question;
use App\Models\Chapter;

class QuestionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(string $subjectId, string $chaptertId)
    {
        $question = Chapter::with('question')->findOrFail($chaptertId);

        return response()->json(['Question' => $question], 200);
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
    public function store(Request $request, string $subjectId, string $chapterId)
    {
        $validated = $request->validate([
            'chapter_id'     => ['sometimes','integer','exists:chapters,id'],
            'question_text'  => 'required|string',
            'question_type'  => 'required|in:mcq,tf',
            'level'         => 'required|in:medium,hard',
            // Options (JSON structure)
            'options'       => 'required|array|min:2',
            'options.*'     => 'required|string',
            // Correct option value
            'correct_option' => 'required|string',
        ]);

        $chapter= Chapter::find($chapterId);
        if (!$chapter) {
            return response()->json([
                'message' => 'this is not the path',
            ], 422);
        }
        
        // Check if correct option exists in options array
        if (!in_array($validated['correct_option'], $validated['options'], true)) {
            return response()->json([
                'message' => 'Correct option must match one of the provided options.',
            ], 422);
        }

        if (isset($validated['options'])) {
            $validated['options'] = json_encode($validated['options']);
        }

        $validated['options'] = json_encode($validated['options']);

        // Save question
        $question = Question::create([
            'chapter_id'     => $validated['chapter_id']?? $chapterId,
            'question_text'  => $validated['question_text'],
            'question_type'  => $validated['question_type'],
            'level'         => $validated['level'],
            'options'       => $validated['options'], // JSON automatically casted
            'correct_option' => $validated['correct_option'],
        ]);

        return response()->json([
            'message' => 'Question created successfully',
            'question' => $question,
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $question = Question::findOrFail($id);
        return response()->json(['question' => $question], 200);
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
    public function update(Request $request, string $subjectId, string $chapterId, string $question_id)
    {
        $validated = $request->validate([
            'chapter_id'     => 'sometimes|integer|exists:chapters,id',
            'question_text'  => 'sometimes|string',
            'question_type'  => 'sometimes|in:mcq,tf',
            'level'          => 'sometimes|in:medium,hard',

            'options'        => 'sometimes|array|min:2',
            'options.*'      => 'required_with:options|string',

            'correct_option' => 'sometimes|string',
        ]);

        $question = Question::where('chapter_id', $chapterId)
                            ->where('id', $question_id)
                            ->firstOrFail();

        if (isset($validated['options']) && isset($validated['correct_option'])) {
            if (!in_array($validated['correct_option'], $validated['options'], true)) {
                return response()->json([
                    'message' => 'Correct option must match one of the updated options.',
                ], 422);
            }
        }

        // If only correct_option updated
        if (!isset($validated['options']) && isset($validated['correct_option'])) {
            if (!in_array($validated['correct_option'], $question->options, true)) {
                return response()->json([
                    'message' => 'Correct option must match one of the current options.',
                ], 422);
            }
        }

        $question->update($validated);

        return response()->json([
            'message' => 'Question updated successfully',
            'question' => $question,
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $subjectId, string $chapterId, string $question_id)
    {
        Question::where('chapter_id', $chapterId)
                ->where('id', $question_id)
                ->delete();

        return response()->json([
            'message' => 'Question deleted successfully',
        ], 200);
    }
}