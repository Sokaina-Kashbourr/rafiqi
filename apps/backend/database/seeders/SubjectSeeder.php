<?php

namespace Database\Seeders;

use App\Models\Stream;
use App\Models\Subject;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class SubjectSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get streams
        $scienceStream = Stream::where('name', 'science')->first();
        $literatureStream = Stream::where('name', 'literature')->first();

        if (!$scienceStream || !$literatureStream) {
            $this->command->error('Streams must be seeded first. Run StreamSeeder.');
            return;
        }

        // Science stream subjects
        $scienceSubjects = [
            [
                'name' => 'Mathematics',
                'stream_id' => $scienceStream->id,
            ],
            [
                'name' => 'Physics',
                'stream_id' => $scienceStream->id,
            ],
            [
                'name' => 'Chemistry',
                'stream_id' => $scienceStream->id,
            ],
            [
                'name' => 'Biology',
                'stream_id' => $scienceStream->id,
            ],
        ];

        // Literature stream subjects
        $literatureSubjects = [
            [
                'name' => 'Arabic',
                'stream_id' => $literatureStream->id,
            ],
            [
                'name' => 'English',
                'stream_id' => $literatureStream->id,
            ],
            [
                'name' => 'History',
                'stream_id' => $literatureStream->id,
            ],
            [
                'name' => 'Geography',
                'stream_id' => $literatureStream->id,
            ],
        ];

        // Create science subjects
        foreach ($scienceSubjects as $subject) {
            Subject::updateOrCreate(
                ['name' => $subject['name']],
                $subject
            );
        }

        // Create literature subjects
        foreach ($literatureSubjects as $subject) {
            Subject::updateOrCreate(
                ['name' => $subject['name']],
                $subject
            );
        }

        $this->command->info('Subjects seeded successfully.');
    }
}

