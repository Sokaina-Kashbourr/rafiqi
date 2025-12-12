<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;
use App\Models\Quiz;
use App\Models\Question;
use App\Models\QuizQuestion;


class QuizController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $quizzes = Quiz::all();
        return response()->json(['quizzes' => $quizzes], 200);
    }

    public function generateQuiz(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'student_id'        => 'required|integer|exists:students,id',
            'chapters'          => 'required|array|min:1',
            'chapters.*'        => 'integer|exists:chapters,id', //checks every elements inside te array
            'num_of_questions'  => 'required|integer|min:10|max:50',
            'level'             => 'required|string|in:medium,hard',
        ]);

        // Extract validated data
        $studentId = $validated['student_id'];
        $chapters = $validated['chapters'];
        $num = (int) $validated['num_of_questions'];
        $level = $validated['level'];

        // prefer questions with requested level/level
        $questions = Question::whereIn('chapter_id', $chapters)
                                ->where('level', $level)
                                ->inRandomOrder()
                                ->limit($num)
                                ->get();

        // If not enough fill from other levels
        if ($questions->count()<$num){
            $needed = $num - $questions->count();
            $addQuestions = Question::whereIn('chapterId', $chapters)
                ->where('level', '!=', $level)
                ->inRandomOrder()
                ->limit($needed)
                ->get();
        }

        // Check again if we have enough questions
        if ($questions->count() + (isset($addQuestions) ? $addQuestions->count() : 0) < $num) {
            return response()->json(['message' => 'Not enough questions available to generate a quiz minimum 10 required' ], 422);
        }

        // mix questions order
        $questions = $questions->shuffle()->take($num)->values();


        // Create quiz + quizQuestions
        DB::beginTransaction();

        try {

            $quiz = Quiz::create([
                'student_id' => $studentId,
                'status'     => 'in_progress',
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
            return response()->json(['error' => $e->getMessage()], 500);
        }

        

        // respond with generated quiz
        return response()->json([
            'message' => 'Quiz generated successfully',
            'requested' => $num,
            'count' => $questions->count(),
            // 'questions' => QuestionResource::collection($questions),
        ], 200);
    }

    public function submitQuiz(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'quizId' => 'required|integer|exists:quizzes,id',
            // Answers expected format: [questionId => selectedOption ('A', 'B', 'C', 'D', 'T', 'F'), ...]
            'answers' => 'required|array|min:1',

            'answers.*.questionId' => 'required|integer|exists:questions,id',
            'answers.*.answer' => 'required|string|in:A,B,C,D,T,F', 
        ]);

        $quizId = $validated['quizId'];

        $quiz = Quiz::find($quizId);

        // check current status to prevent resubmission
        if ($quiz->status === 'submitted' || $quiz->status === 'submitted') {
            return response()->json([
                'message' => 'This quiz has already been submitted or submitted.',
                'quizId' => $quizId,
            ], 400);
        }

        // Grading to ResultController
        // We initialize the ResultController and pass the request data directly to its store method.
        // The ResultController is responsible for scoring and saving data to the Result/ResultDetail models.
        $resultController = new ResultController();
        $gradingResponse = $resultController->store($request);
        
        if ($gradingResponse->getStatusCode() === 201) {
            
            DB::beginTransaction();
            
            try {
                $quiz->update([
                    'status' => 'submitted',
                ]);
                DB::commit();

                // Get the content from the successful JSON response for final output
                $resultContent = json_decode($gradingResponse->getContent(), true);
                
                return response()->json([
                    'message' => 'Quiz submission successful. Results are available.',
                    'quizId' => $quizId,
                    'result' => $resultContent,
                ], 200);

            } catch (\Throwable $e) {
                DB::rollBack();
                // If status update fails, the result is still saved, but log this error.
                return response()->json([
                    'message' => 'Quiz graded but failed to update quiz status.',
                    'error' => $e->getMessage()
                ], 500);
            }
        }
        
        // 5. Handle Grading Failure
        return $gradingResponse; // Pass through the error response from ResultController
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
        //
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
