<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use App\Models\{Quiz, QuizQuestion, Question, Result, ResultDetail};

class QuizController extends Controller
{
    /**
     * Generate a quiz with customized and randomly selected questions
     */
    public function generateQuiz(Request $request): JsonResponse
    {
        // Normalize field names to support both camelCase and snake_case
        if ($request->has('num_of_questions') && !$request->has('numOfQuestions')) {
            $request->merge(['numOfQuestions' => $request->input('num_of_questions')]);
        }

        $validated = $request->validate([
            'chapters'        => 'required|array|min:1',
            'chapters.*'      => 'integer|exists:chapters,id', // checks every element inside the array
            'numOfQuestions'  => 'required|integer|min:1|max:50',
            'level'           => 'required|string|in:medium,hard',
        ]);

        // Get student ID from authenticated user
        $studentId = auth()->user()->student->id;

        // Extract validated data
        $chapters = $validated['chapters'];
        $num = (int) $validated['numOfQuestions'];
        $level = $validated['level'];

        // Prefer questions with requested level
        $questions = Question::whereIn('chapter_id', $chapters)
            ->where('level', $level)
            ->inRandomOrder()
            ->limit($num)
            ->get();

        // If not enough, fill from other levels
        if ($questions->count() < $num) {
            $needed = $num - $questions->count();
            $addQuestions = Question::whereIn('chapter_id', $chapters)
                ->where('level', '!=', $level)
                ->whereNotIn('id', $questions->pluck('id')) // Avoid duplicates
                ->inRandomOrder()
                ->limit($needed)
                ->get();
            
            // Merge additional questions
            $questions = $questions->merge($addQuestions);
        }

        // Use all available questions (up to the requested number)
        $availableCount = $questions->count();
        $questions = $questions->shuffle()->take(min($num, $availableCount))->values();
        
        // Log if fewer questions are available than requested
        if ($availableCount < $num) {
            Log::info("Quiz generation: Requested {$num} questions, but only {$availableCount} available.");
        }

        // Create quiz + quizQuestions
        DB::beginTransaction();

        try {
            $quiz = Quiz::create([
                'student_id' => $studentId,
                'chapters' => $chapters,
                'num_of_questions' => $num,
                'level' => $level,
                'status' => 'in_progress',
            ]);

            foreach ($questions as $index => $q) {
                QuizQuestion::create([
                    'quiz_id'     => $quiz->id,
                    'question_id' => $q->id,
                    'order'       => $index + 1,
                ]);
            }

            DB::commit();

        } catch (\Throwable $e) {
            DB::rollBack();
            return response()->json([
                'error' => 'Failed to generate quiz: ' . $e->getMessage()
            ], 500);
        }

        // Respond with generated quiz
        $response = [
            'message' => 'Quiz generated successfully',
            'quiz_id' => $quiz->id,
            'requested' => $num,
            'count' => $questions->count(),
            'questions' => $questions,
        ];
        
        // Add warning message if fewer questions available
        if ($questions->count() < $num) {
            $response['warning'] = "These are all the questions we have ({$questions->count()} available).";
        }
        
        return response()->json($response, 200);
    }

    /**
     * Alias for generateQuiz to maintain backward compatibility with routes
     */
    public function store(Request $request): JsonResponse
    {
        return $this->generateQuiz($request);
    }

    /**
     * Get a quiz by ID and validate ownership and status
     */
    public function show($id): JsonResponse
    {
        $studentId = auth()->user()->student->id;
        
        // Load quiz with questions ordered by the pivot table order
        $quiz = Quiz::with(['questions' => function($query) {
            $query->orderByPivot('order', 'asc');
        }])->where('id', $id)
            ->where('student_id', $studentId)
            ->first();

        if (!$quiz) {
            return response()->json([
                'message' => 'Quiz not found or you do not have permission to access it.'
            ], 404);
        }

        // Check if quiz is already submitted
        if ($quiz->status === 'submitted') {
            return response()->json([
                'message' => 'This quiz has already been submitted and cannot be accessed.',
                'quiz_id' => $quiz->id,
                'status' => $quiz->status
            ], 403);
        }

        // Get questions with their options - ensure we have questions
        if ($quiz->questions->isEmpty()) {
            return response()->json([
                'message' => 'Quiz questions not found. Please create a new quiz.',
                'quiz_id' => $quiz->id,
            ], 404);
        }

        $questions = $quiz->questions->map(function($question) {
            // Get raw attribute first, then apply cast manually
            $rawOptions = $question->getAttributes()['options'] ?? null;
            $options = [];
            
            if ($rawOptions !== null) {
                // If it's already an array (from cast), use it
                if (is_array($question->options)) {
                    $options = $question->options;
                } 
                // If it's a JSON string, decode it
                elseif (is_string($rawOptions)) {
                    $decoded = json_decode($rawOptions, true);
                    $options = is_array($decoded) ? $decoded : [];
                }
                // If it's already decoded but not array, try to convert
                elseif (is_array($rawOptions)) {
                    $options = $rawOptions;
                }
            }
            
            // Debug logging if options are empty
            if (empty($options)) {
                \Log::warning('Question has empty options', [
                    'question_id' => $question->id,
                    'question_text' => substr($question->question_text, 0, 50),
                    'raw_options_type' => gettype($rawOptions),
                    'raw_options' => $rawOptions,
                    'casted_options_type' => gettype($question->options),
                    'casted_options' => $question->options
                ]);
            }
            
            return [
                'id' => $question->id,
                'question_text' => $question->question_text,
                'question_type' => $question->question_type,
                'level' => $question->level,
                'options' => $options,
                'correct_option' => $question->correct_option, // Include for reference
            ];
        });

        return response()->json([
            'quiz_id' => $quiz->id,
            'status' => $quiz->status,
            'created_at' => $quiz->created_at,
            'questions' => $questions,
            'requested' => $quiz->num_of_questions,
            'count' => $questions->count(),
        ]);
    }

    public function submit(Request $request, $quiz)
    {
        // Find quiz by ID and verify it belongs to the authenticated student
        $studentId = auth()->user()->student->id;
        $quiz = Quiz::where('id', $quiz)
            ->where('student_id', $studentId)
            ->firstOrFail();

        // Check if quiz is already submitted
        if ($quiz->status === 'submitted') {
            return response()->json([
                'message' => 'This quiz has already been submitted and cannot be submitted again.'
            ], 403);
        }

        $answers = $request->validate([
            'answers' => 'required|array',
            'answers.*.question_id' => 'required|integer|exists:questions,id',
            'answers.*.answer' => 'nullable|string',
        ]);

        DB::beginTransaction();
        
        try {
        $score = 0;
        $result = Result::create([
            'quiz_id' => $quiz->id,
            'student_id' => $quiz->student_id,
            'score' => 0
        ]);

        foreach ($answers['answers'] as $item) {
            $question = Question::findOrFail($item['question_id']);
                $studentAnswer = $item['answer'] ?? '';
                $isCorrect = !empty($studentAnswer) && $studentAnswer === $question->correct_option;

            if ($isCorrect) $score++;

            ResultDetail::create([
                'result_id' => $result->id,
                'question_id' => $question->id,
                    'student_answer' => $studentAnswer,
                'is_correct' => $isCorrect,
                    'question_snapshot' => $question->toArray(),
                    'feedback' => null // Can be null or empty string
            ]);
        }

        $result->update([
            'score' => $score,
            'completed_at' => now()
        ]);

        $quiz->update(['status' => 'submitted']);

            $result->refresh()->load('resultDetails.question');
            
            // Convert to array and add calculated fields for frontend
            $resultArray = $result->toArray();
            $resultArray['total_questions'] = $result->resultDetails->count();
            $resultArray['correct_answers'] = $score;
            $resultArray['resultDetails'] = $result->resultDetails->toArray();
            $resultArray['details'] = $result->resultDetails->toArray(); // Alias for frontend compatibility
            
            DB::commit();
            
            return response()->json($resultArray);
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Error submitting quiz: ' . $e->getMessage(), [
                'quiz_id' => $quiz->id,
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
            return response()->json([
                'message' => 'Failed to submit quiz: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Delete/Quit a quiz (only if in progress)
     */
    public function destroy($id): JsonResponse
    {
        $studentId = auth()->user()->student->id;
        
        $quiz = Quiz::where('id', $id)
            ->where('student_id', $studentId)
            ->first();

        if (!$quiz) {
            return response()->json([
                'message' => 'Quiz not found or you do not have permission to delete it.'
            ], 404);
        }

        // Only allow deletion if quiz is in progress
        if ($quiz->status === 'submitted') {
            return response()->json([
                'message' => 'Cannot delete a submitted quiz.'
            ], 403);
        }

        // Delete the quiz (cascade will handle quiz_questions)
        $quiz->delete();

        return response()->json([
            'message' => 'Quiz deleted successfully.'
        ], 200);
    }
}
