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

        // Algebra questions (15 questions total)
        $algebraQuestions = [
            // Medium questions (10 questions)
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'What is the solution to x + 5 = 10?',
                'question_type' => 'mcq',
                'level' => 'medium',
                'options' => ['x = 3', 'x = 5', 'x = 10', 'x = 15'],
                'correct_option' => 'x = 5',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'Solve for y: 2y - 3 = 7',
                'question_type' => 'mcq',
                'level' => 'medium',
                'options' => ['y = 2', 'y = 5', 'y = 10', 'y = 14'],
                'correct_option' => 'y = 5',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'Simplify: 3x + 2x - x',
                'question_type' => 'mcq',
                'level' => 'medium',
                'options' => ['4x', '5x', '6x', 'x'],
                'correct_option' => '4x',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'What is 2(x + 3) when expanded?',
                'question_type' => 'mcq',
                'level' => 'medium',
                'options' => ['2x + 3', '2x + 5', '2x + 6', 'x + 6'],
                'correct_option' => '2x + 6',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'Solve: 3x + 4 = 16',
                'question_type' => 'mcq',
                'level' => 'medium',
                'options' => ['x = 4', 'x = 5', 'x = 6', 'x = 7'],
                'correct_option' => 'x = 4',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'What is the value of 5a - 2a when a = 3?',
                'question_type' => 'mcq',
                'level' => 'medium',
                'options' => ['3', '6', '9', '15'],
                'correct_option' => '9',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'Solve: x/2 = 6',
                'question_type' => 'mcq',
                'level' => 'medium',
                'options' => ['x = 3', 'x = 8', 'x = 12', 'x = 18'],
                'correct_option' => 'x = 12',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'Simplify: (x + 2)(x + 3)',
                'question_type' => 'mcq',
                'level' => 'medium',
                'options' => ['x² + 5x + 6', 'x² + 6', 'x² + 5x', '2x + 5'],
                'correct_option' => 'x² + 5x + 6',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'What is the coefficient of x in 5x + 3?',
                'question_type' => 'mcq',
                'level' => 'medium',
                'options' => ['5', '3', 'x', '8'],
                'correct_option' => '5',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'Solve: 2x + 5 = 3x - 1',
                'question_type' => 'mcq',
                'level' => 'medium',
                'options' => ['x = 4', 'x = 5', 'x = 6', 'x = 7'],
                'correct_option' => 'x = 6',
            ],
            // Hard questions (5 questions)
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'Factor: x² - 9',
                'question_type' => 'mcq',
                'level' => 'hard',
                'options' => ['(x - 3)(x + 3)', '(x - 9)(x + 1)', '(x - 3)²', '(x + 3)²'],
                'correct_option' => '(x - 3)(x + 3)',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'Solve the quadratic equation: x² - 5x + 6 = 0',
                'question_type' => 'mcq',
                'level' => 'hard',
                'options' => ['x = 2 or x = 3', 'x = 1 or x = 6', 'x = -2 or x = -3', 'x = 0 or x = 5'],
                'correct_option' => 'x = 2 or x = 3',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'Simplify: (x² - 4) / (x - 2)',
                'question_type' => 'mcq',
                'level' => 'hard',
                'options' => ['x - 2', 'x + 2', 'x² - 2', 'x + 4'],
                'correct_option' => 'x + 2',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'What is the solution set for |x - 3| = 5?',
                'question_type' => 'mcq',
                'level' => 'hard',
                'options' => ['x = 8', 'x = -2', 'x = 8 or x = -2', 'x = 3'],
                'correct_option' => 'x = 8 or x = -2',
            ],
            [
                'chapter_id' => $algebraChapter->id,
                'question_text' => 'Solve the system: x + y = 5 and 2x - y = 1',
                'question_type' => 'mcq',
                'level' => 'hard',
                'options' => ['x = 2, y = 3', 'x = 3, y = 2', 'x = 1, y = 4', 'x = 4, y = 1'],
                'correct_option' => 'x = 2, y = 3',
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

