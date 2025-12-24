<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     * 
     * Dependency order:
     * 1. Streams (no dependencies)
     * 2. Subjects (depends on Streams)
     * 3. Chapters (depends on Subjects)
     * 4. Questions (depends on Chapters)
     * 5. Users & Students (depends on Streams)
     */
    public function run(): void
    {
        $this->command->info('Starting database seeding...');
        
        // Step 1: Seed streams first (required for subjects and students)
        $this->command->info('Seeding streams...');
        $this->call(StreamSeeder::class);
        
        // Step 2: Seed subjects (depends on streams)
        $this->command->info('Seeding subjects...');
        $this->call(SubjectSeeder::class);
        
        // Step 3: Seed chapters (depends on subjects)
        $this->command->info('Seeding chapters...');
        $this->call(ChapterSeeder::class);
        
        // Step 4: Seed questions (depends on chapters)
        $this->command->info('Seeding questions...');
        $this->call(QuestionSeeder::class);
        
        // Step 5: Seed users and students (depends on streams)
        $this->command->info('Seeding users and students...');
        $this->call(UserSeeder::class);
        
        $this->command->info('Database seeding completed successfully!');
    }
}
