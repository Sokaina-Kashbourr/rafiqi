<?php

namespace Database\Seeders;

use App\Models\Student;
use App\Models\Stream;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get science stream
        $scienceStream = Stream::where('name', 'science')->first();

        if (!$scienceStream) {
            $this->command->error('Streams must be seeded first. Run StreamSeeder.');
            return;
        }

        // Create admin user
        $admin = User::updateOrCreate(
            ['username' => 'admin'],
            [
                'name' => 'Admin User',
                'role' => 'admin',
                'password' => Hash::make('password'),
                'status' => 'approve',
            ]
        );

        // Create a science stream student user
        $studentUser = User::updateOrCreate(
            ['username' => 'student'],
            [
                'name' => 'Ahmed Ali',
                'role' => 'student',
                'password' => Hash::make('password'),
                'status' => 'approve',
            ]
        );

        // Create student profile for the science student
        Student::updateOrCreate(
            ['email' => 'ahmed.ali@example.com'],
            [
                'user_id' => $studentUser->id,
                'email' => 'ahmed.ali@example.com',
                'city' => 'Benghazi',
                'school_name' => 'Al-Fateh High School',
                'phone_number' => '0912345678',
                'stream_id' => $scienceStream->id,
            ]
        );

        // Create a center user
        $centerUser = User::updateOrCreate(
            ['username' => 'center'],
            [
                'name' => 'Education Center',
                'role' => 'center',
                'password' => Hash::make('password'),
                'status' => 'approve',
            ]
        );

        $this->command->info('Users seeded successfully.');
        $this->command->info('Admin: username=admin, password=password');
        $this->command->info('Student (Science): username=student, password=password');
        $this->command->info('Center: username=center, password=password');
    }
}

