<?php

namespace Database\Seeders;

use App\Models\Chapter;
use App\Models\Subject;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ChapterSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get subjects
        $math = Subject::where('name', 'Mathematics')->first();
        $physics = Subject::where('name', 'Physics')->first();
        $chemistry = Subject::where('name', 'Chemistry')->first();
        $biology = Subject::where('name', 'Biology')->first();
        $arabic = Subject::where('name', 'Arabic')->first();
        $english = Subject::where('name', 'English')->first();
        $history = Subject::where('name', 'History')->first();
        $geography = Subject::where('name', 'Geography')->first();

        if (!$math || !$physics) {
            $this->command->error('Subjects must be seeded first. Run SubjectSeeder.');
            return;
        }

        // Mathematics chapters
        $mathChapters = [
            [
                'title' => 'Algebra Basics',
                'description' => 'Introduction to algebraic expressions and equations',
                'order' => 1,
                'subject_id' => $math->id,
            ],
            [
                'title' => 'Geometry Fundamentals',
                'description' => 'Understanding shapes, angles, and spatial relationships',
                'order' => 2,
                'subject_id' => $math->id,
            ],
            [
                'title' => 'Calculus Introduction',
                'description' => 'Limits, derivatives, and basic integration techniques',
                'order' => 3,
                'subject_id' => $math->id,
            ],
            [
                'title' => 'Statistics and Probability',
                'description' => 'Data analysis, probability distributions, and statistical inference',
                'order' => 4,
                'subject_id' => $math->id,
            ],
        ];

        // Physics chapters
        $physicsChapters = [
            [
                'title' => 'Mechanics',
                'description' => 'Motion, forces, and energy in physical systems',
                'order' => 1,
                'subject_id' => $physics->id,
            ],
            [
                'title' => 'Thermodynamics',
                'description' => 'Heat, temperature, and energy transfer',
                'order' => 2,
                'subject_id' => $physics->id,
            ],
            [
                'title' => 'Electricity and Magnetism',
                'description' => 'Electric circuits, magnetic fields, and electromagnetic induction',
                'order' => 3,
                'subject_id' => $physics->id,
            ],
            [
                'title' => 'Waves and Optics',
                'description' => 'Wave properties, sound, light, and optical phenomena',
                'order' => 4,
                'subject_id' => $physics->id,
            ],
        ];

        // Chemistry chapters
        $chemistryChapters = [
            [
                'title' => 'Organic Chemistry',
                'description' => 'Carbon compounds and their reactions',
                'order' => 1,
                'subject_id' => $chemistry->id,
            ],
            [
                'title' => 'Inorganic Chemistry',
                'description' => 'Properties and reactions of inorganic compounds',
                'order' => 2,
                'subject_id' => $chemistry->id,
            ],
            [
                'title' => 'Physical Chemistry',
                'description' => 'Chemical thermodynamics, kinetics, and equilibria',
                'order' => 3,
                'subject_id' => $chemistry->id,
            ],
        ];

        // Biology chapters
        $biologyChapters = [
            [
                'title' => 'Cell Biology',
                'description' => 'Structure and function of cells',
                'order' => 1,
                'subject_id' => $biology->id,
            ],
            [
                'title' => 'Genetics',
                'description' => 'Heredity, DNA, and genetic variation',
                'order' => 2,
                'subject_id' => $biology->id,
            ],
            [
                'title' => 'Human Anatomy',
                'description' => 'Structure and function of human body systems',
                'order' => 3,
                'subject_id' => $biology->id,
            ],
        ];

        // Literature subjects chapters (minimal examples)
        $historyChapters = [
            [
                'title' => 'World War II',
                'description' => 'Major events and consequences of the second world war',
                'order' => 1,
                'subject_id' => $history->id,
            ],
        ];

        // Seed all chapters
        $allChapters = array_merge(
            $mathChapters,
            $physicsChapters,
            $chemistryChapters,
            $biologyChapters,
            $historyChapters
        );

        foreach ($allChapters as $chapter) {
            Chapter::updateOrCreate(
                [
                    'title' => $chapter['title'],
                    'subject_id' => $chapter['subject_id'],
                ],
                $chapter
            );
        }

        $this->command->info('Chapters seeded successfully.');
    }
}

