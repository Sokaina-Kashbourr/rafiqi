<?php

namespace Database\Seeders;

use App\Models\Course;
use App\Models\Center;
use App\Models\Subject;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CourseSeeder extends Seeder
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

        if (!$math || !$physics) {
            $this->command->error('Subjects must be seeded first. Run SubjectSeeder.');
            return;
        }

        // Get center
        $center = Center::first();

        if (!$center) {
            $this->command->error('Centers must be seeded first. Run CenterSeeder.');
            return;
        }

        // Define courses
        $courses = [
            // Mathematics courses
            [
                'subject_id' => $math->id,
                'center_id' => $center->id,
                'title' => 'Advanced Mathematics Course',
                'description' => 'Comprehensive mathematics course covering algebra, calculus, and geometry.',
                'teacher' => 'Dr. Ahmed Mohammed',
                'start_date' => now()->addDays(7)->format('Y-m-d'),
                'end_date' => now()->addDays(97)->format('Y-m-d'),
                'status' => 'available',
            ],
            [
                'subject_id' => $math->id,
                'center_id' => $center->id,
                'title' => 'Mathematics Basics',
                'description' => 'Fundamental mathematics concepts for beginners.',
                'teacher' => 'Prof. Fatima Ali',
                'start_date' => now()->addDays(14)->format('Y-m-d'),
                'end_date' => now()->addDays(104)->format('Y-m-d'),
                'status' => 'available',
            ],

            // Physics courses
            [
                'subject_id' => $physics->id,
                'center_id' => $center->id,
                'title' => 'Physics Fundamentals',
                'description' => 'Introduction to physics covering mechanics, thermodynamics, and waves.',
                'teacher' => 'Dr. Omar Hassan',
                'start_date' => now()->addDays(10)->format('Y-m-d'),
                'end_date' => now()->addDays(100)->format('Y-m-d'),
                'status' => 'available',
            ],
            [
                'subject_id' => $physics->id,
                'center_id' => $center->id,
                'title' => 'Advanced Physics',
                'description' => 'Advanced topics in physics including quantum mechanics and relativity.',
                'teacher' => 'Dr. Omar Hassan',
                'start_date' => now()->addDays(21)->format('Y-m-d'),
                'end_date' => now()->addDays(111)->format('Y-m-d'),
                'status' => 'available',
            ],

            // Chemistry courses
            [
                'subject_id' => $chemistry->id,
                'center_id' => $center->id,
                'title' => 'General Chemistry',
                'description' => 'Basic chemistry principles including atomic structure, bonding, and reactions.',
                'teacher' => 'Dr. Khadija Ibrahim',
                'start_date' => now()->addDays(15)->format('Y-m-d'),
                'end_date' => now()->addDays(105)->format('Y-m-d'),
                'status' => 'available',
            ],

            // Biology courses
            [
                'subject_id' => $biology->id,
                'center_id' => $center->id,
                'title' => 'Biology Essentials',
                'description' => 'Core biology concepts covering cell biology, genetics, and ecology.',
                'teacher' => 'Dr. Salma Ahmed',
                'start_date' => now()->addDays(12)->format('Y-m-d'),
                'end_date' => now()->addDays(102)->format('Y-m-d'),
                'status' => 'available',
            ],

            // Arabic courses
            [
                'subject_id' => $arabic->id,
                'center_id' => $center->id,
                'title' => 'Arabic Language & Literature',
                'description' => 'Comprehensive Arabic language course focusing on grammar, literature, and writing.',
                'teacher' => 'Dr. Mohammed Al-Zawi',
                'start_date' => now()->addDays(18)->format('Y-m-d'),
                'end_date' => now()->addDays(108)->format('Y-m-d'),
                'status' => 'available',
            ],

            // English courses
            [
                'subject_id' => $english->id,
                'center_id' => $center->id,
                'title' => 'English Language Skills',
                'description' => 'Improve your English language skills including reading, writing, and communication.',
                'teacher' => 'Ms. Sarah Johnson',
                'start_date' => now()->addDays(20)->format('Y-m-d'),
                'end_date' => now()->addDays(110)->format('Y-m-d'),
                'status' => 'available',
            ],
        ];

        // Create courses
        foreach ($courses as $courseData) {
            Course::updateOrCreate(
                [
                    'subject_id' => $courseData['subject_id'],
                    'center_id' => $courseData['center_id'],
                    'title' => $courseData['title'],
                ],
                $courseData
            );
        }

        $this->command->info('Courses seeded successfully.');
    }
}

