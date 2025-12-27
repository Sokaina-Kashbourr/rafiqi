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
            'numOfQuestions'  => 'required|integer|min:10|max:50',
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

        // Check again if we have enough questions
        if ($questions->count() < $num) {
            return response()->json([
                'message' => 'Not enough questions available to generate a quiz. Minimum ' . $num . ' questions required, but only ' . $questions->count() . ' found.',
            ], 422);
        }

        // Shuffle and take exactly the requested number
        $questions = $questions->shuffle()->take($num)->values();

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
        return response()->json([
            'message' => 'Quiz generated successfully',
            'quiz_id' => $quiz->id,
            'requested' => $num,
            'count' => $questions->count(),
            'questions' => $questions,
        ], 200);
    }

    /**
     * Alias for generateQuiz to maintain backward compatibility with routes
     */
    public function store(Request $request): JsonResponse
    {
        return $this->generateQuiz($request);
    }

    public function submit(Request $request, $quiz)
    {
        // Find quiz by ID and verify it belongs to the authenticated student
        $studentId = auth()->user()->student->id;
        $quiz = Quiz::where('id', $quiz)
            ->where('student_id', $studentId)
            ->firstOrFail();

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
}
