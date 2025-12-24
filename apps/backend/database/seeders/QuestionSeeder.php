<?php

namespace Database\Seeders;

use App\Models\Chapter;
use App\Models\Question;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class QuestionSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get some chapters to seed questions for
        $algebraChapter = Chapter::where('title', 'Algebra Basics')->first();
        $geometryChapter = Chapter::where('title', 'Geometry Fundamentals')->first();
        $mechanicsChapter = Chapter::where('title', 'Mechanics')->first();

        if (!$algebraChapter) {
            $this->command->error('Chapters must be seeded first. Run ChapterSeeder.');
            return;
        }

        // Algebra questions
        $algebraQuestions = [
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'What is the solution to x + 5 = 10?',
                'question_type' => 'mcq',
                'level' => 'medium',
                'options' => ['x = 3', 'x = 5', 'x = 10', 'x = 15'],
                'correct_option' => '1', // Index as string
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'Solve for y: 2y - 3 = 7',
                'question_type' => 'mcq',
                'level' => 'medium',
                'options' => ['y = 2', 'y = 5', 'y = 10', 'y = 14'],
                'correct_option' => '1', // Index as string
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'Simplify: 3x + 2x - x',
                'question_type' => 'mcq',
                'level' => 'medium',
                'options' => ['4x', '5x', '6x', 'x'],
                'correct_option' => '0', // Index as string
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'Factor: x² - 9',
                'question_type' => 'mcq',
                'level' => 'hard',
                'options' => ['(x - 3)(x + 3)', '(x - 9)(x + 1)', '(x - 3)²', '(x + 3)²'],
                'correct_option' => '0', // Index as string
            ],
        ];

        // Geometry questions
        $geometryQuestions = [];
        if ($geometryChapter) {
            $geometryQuestions = [
                [
                    'chapter_id' => $geometryChapter->id,
                    'question_text' => 'What is the sum of angles in a triangle?',
                    'question_type' => 'mcq',
                    'level' => 'medium',
                    'options' => ['90°', '180°', '270°', '360°'],
                    'correct_option' => '1', // Index as string
                ],
                [
                    'chapter_id' => $geometryChapter->id,
                    'question_text' => 'What is the area of a circle with radius 5?',
                    'question_type' => 'mcq',
                    'level' => 'hard',
                    'options' => ['10π', '25π', '50π', '100π'],
                    'correct_option' => '1', // Index as string
                ],
            ];
        }

        // Physics questions
        $physicsQuestions = [];
        if ($mechanicsChapter) {
            $physicsQuestions = [
                [
                    'chapter_id' => $mechanicsChapter->id,
                    'question_text' => 'What is the formula for kinetic energy?',
                    'question_type' => 'mcq',
                    'level' => 'medium',
                    'options' => ['mgh', '½mv²', 'Fd', 'ma'],
                    'correct_option' => '1', // Index as string
                ],
                [
                    'chapter_id' => $mechanicsChapter->id,
                    'question_text' => 'If a car travels 100 km in 2 hours, what is its average speed?',
                    'question_type' => 'mcq',
                    'level' => 'medium',
                    'options' => ['50 km/h', '100 km/h', '200 km/h', '25 km/h'],
                    'correct_option' => '0', // Index as string
                ],
            ];
        }

        // Seed all questions
        $allQuestions = array_merge($algebraQuestions, $geometryQuestions, $physicsQuestions);

        foreach ($allQuestions as $index => $question) {
            Question::updateOrCreate(
                [
                    'chapter_id' => $question['chapter_id'],
                    'question_text' => $question['question_text'],
                ],
                $question
            );
        }

        $this->command->info('Questions seeded successfully.');
    }
}

