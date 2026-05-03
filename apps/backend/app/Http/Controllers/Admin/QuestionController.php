<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Question;
use App\Models\Chapter;
use Illuminate\Database\QueryException;

class QuestionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(string $subjectId, string $chapterId)
    {
        $chapter = Chapter::with('questions')->findOrFail($chapterId);

        return response()->json(['Question' => ['questions' => $chapter->questions]], 200);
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

        try {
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
        } catch (QueryException $e) {
            // Handle duplicate entry error
            if ($e->getCode() == 23000) {
                return response()->json([
                    'message' => 'A question with this text already exists in this chapter. Please modify the question text.',
                ], 422);
            }
            throw $e;
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $question = Question::findOrFail($id);
        
        // Ensure options is always an array
        $options = $question->options;
        if (!is_array($options)) {
            // If options is a JSON string, decode it
            if (is_string($options)) {
                $decoded = json_decode($options, true);
                $options = is_array($decoded) ? $decoded : [];
            } else {
                $options = [];
            }
        }
        
        // Return question with ensured array options
        $questionData = $question->toArray();
        $questionData['options'] = $options;
        
        return response()->json(['question' => $questionData], 200);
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

        try {
            $question->update($validated);

            return response()->json([
                'message' => 'Question updated successfully',
                'question' => $question,
            ], 200);
        } catch (QueryException $e) {
            // Handle duplicate entry error
            if ($e->getCode() == 23000) {
                return response()->json([
                    'message' => 'A question with this text already exists in this chapter. Please modify the question text.',
                ], 422);
            }
            throw $e;
        }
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