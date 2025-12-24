<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\{Quiz, Question, Result, ResultDetail};

class QuizController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'chapters' => 'required|array',
            'num_of_questions' => 'required|integer|min:1',
            'level' => 'required|in:medium,hard'
        ]);

        $studentId = auth()->user()->student->id;

        $quiz = Quiz::create([
            'student_id' => $studentId,
            'chapters' => $data['chapters'],
            'num_of_questions' => $data['num_of_questions'],
            'level' => $data['level'],
            'status' => 'in_progress'
        ]);

        $questions = Question::whereIn('chapter_id', $data['chapters'])
            ->where('level', $data['level'])
            ->inRandomOrder()
            ->limit($data['num_of_questions'])
            ->get();

        return response()->json([
            'quiz_id' => $quiz->id,
            'questions' => $questions
        ]);
    }

    public function submit(Request $request, Quiz $quiz)
    {
        $answers = $request->validate([
            'answers' => 'required|array'
        ]);

        $score = 0;
        $result = Result::create([
            'quiz_id' => $quiz->id,
            'student_id' => $quiz->student_id,
            'score' => 0
        ]);

        foreach ($answers['answers'] as $item) {
            $question = Question::findOrFail($item['question_id']);
            $isCorrect = $item['answer'] == $question->correct_option;

            if ($isCorrect) $score++;

            ResultDetail::create([
                'result_id' => $result->id,
                'question_id' => $question->id,
                'student_answer' => $item['answer'],
                'is_correct' => $isCorrect,
                'question_snapshot' => $question->toArray()
            ]);
        }

        $result->update([
            'score' => $score,
            'completed_at' => now()
        ]);

        $quiz->update(['status' => 'submitted']);

        return response()->json($result->load('details'));
    }
}
