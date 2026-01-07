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

        // Literature subjects chapters
        // Arabic chapters
        $arabicChapters = [];
        if ($arabic) {
            $arabicChapters = [
                [
                    'title' => 'Arabic Grammar Basics',
                    'description' => 'Introduction to Arabic grammar, sentence structure, and basic rules',
                    'order' => 1,
                    'subject_id' => $arabic->id,
                ],
                [
                    'title' => 'Classical Arabic Literature',
                    'description' => 'Study of classical Arabic poetry and prose from the golden age',
                    'order' => 2,
                    'subject_id' => $arabic->id,
                ],
                [
                    'title' => 'Modern Arabic Literature',
                    'description' => 'Contemporary Arabic novels, short stories, and literary movements',
                    'order' => 3,
                    'subject_id' => $arabic->id,
                ],
                [
                    'title' => 'Arabic Rhetoric',
                    'description' => 'Figures of speech, literary devices, and rhetorical analysis',
                    'order' => 4,
                    'subject_id' => $arabic->id,
                ],
            ];
        }

        // English chapters
        $englishChapters = [];
        if ($english) {
            $englishChapters = [
                [
                    'title' => 'English Grammar Fundamentals',
                    'description' => 'Parts of speech, sentence structure, and grammatical rules',
                    'order' => 1,
                    'subject_id' => $english->id,
                ],
                [
                    'title' => 'Shakespearean Literature',
                    'description' => 'Study of Shakespeare\'s plays, sonnets, and literary techniques',
                    'order' => 2,
                    'subject_id' => $english->id,
                ],
                [
                    'title' => 'Modern English Literature',
                    'description' => '20th and 21st century English novels, poetry, and drama',
                    'order' => 3,
                    'subject_id' => $english->id,
                ],
                [
                    'title' => 'Literary Analysis',
                    'description' => 'Critical reading, analysis techniques, and essay writing',
                    'order' => 4,
                    'subject_id' => $english->id,
                ],
            ];
        }

        // History chapters
        $historyChapters = [];
        if ($history) {
            $historyChapters = [
                [
                    'title' => 'World War II',
                    'description' => 'Major events and consequences of the second world war',
                    'order' => 1,
                    'subject_id' => $history->id,
                ],
                [
                    'title' => 'Ancient Civilizations',
                    'description' => 'Mesopotamia, Egypt, Greece, and Rome',
                    'order' => 2,
                    'subject_id' => $history->id,
                ],
                [
                    'title' => 'Islamic History',
                    'description' => 'The rise of Islam, caliphates, and Islamic empires',
                    'order' => 3,
                    'subject_id' => $history->id,
                ],
                [
                    'title' => 'Modern Middle East',
                    'description' => '20th century Middle Eastern history and contemporary issues',
                    'order' => 4,
                    'subject_id' => $history->id,
                ],
            ];
        }

        // Geography chapters
        $geographyChapters = [];
        if ($geography) {
            $geographyChapters = [
                [
                    'title' => 'Physical Geography',
                    'description' => 'Landforms, climate, and natural processes',
                    'order' => 1,
                    'subject_id' => $geography->id,
                ],
                [
                    'title' => 'Human Geography',
                    'description' => 'Population, settlements, and cultural geography',
                    'order' => 2,
                    'subject_id' => $geography->id,
                ],
                [
                    'title' => 'Middle East Geography',
                    'description' => 'Physical and political geography of the Middle East region',
                    'order' => 3,
                    'subject_id' => $geography->id,
                ],
                [
                    'title' => 'Economic Geography',
                    'description' => 'Resources, trade, and economic development',
                    'order' => 4,
                    'subject_id' => $geography->id,
                ],
            ];
        }

        // Seed all chapters
        $allChapters = array_merge(
            $mathChapters,
            $physicsChapters,
            $chemistryChapters,
            $biologyChapters,
            $arabicChapters,
            $englishChapters,
            $historyChapters,
            $geographyChapters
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

