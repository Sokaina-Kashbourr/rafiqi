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
        // Get literature stream
        $literatureStream = Stream::where('name', 'literature')->first();

        if (!$scienceStream || !$literatureStream) {
            $this->command->error('Streams must be seeded first. Run StreamSeeder.');
            return;
        }

        // Create admin user
        $admin = User::updateOrCreate(
            ['username' => 'admin'],
            [
                'name' => 'Admin User',
                'role' => 'admin',
                'password' => Hash::make('0'),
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

        // Create a literature stream student user
        $literatureUser = User::updateOrCreate(
            ['username' => 'student_lit'],
            [
                'name' => 'Layla Literature',
                'role' => 'student',
                'password' => Hash::make('password'),
                'status' => 'approve',
            ]
        );

        // Create student profile for the literature student
        Student::updateOrCreate(
            ['email' => 'layla.literature@example.com'],
            [
                'user_id' => $literatureUser->id,
                'email' => 'layla.literature@example.com',
                'city' => 'Tripoli',
                'school_name' => 'Al-Adab High School',
                'phone_number' => '0922222222',
                'stream_id' => $literatureStream->id,
            ]
        );

        // Additional students (3–10) – use updateOrCreate so existing data is preserved
        $moreStudents = [
            ['username' => 'student3', 'name' => 'Omar Hassan', 'email' => 'omar.hassan@example.com', 'city' => 'Misrata', 'school_name' => 'Misrata Secondary School', 'phone' => '0933333333', 'stream' => 'science'],
            ['username' => 'student4', 'name' => 'Fatima Mahmoud', 'email' => 'fatima.mahmoud@example.com', 'city' => 'Benghazi', 'school_name' => 'Benghazi Girls School', 'phone' => '0944444444', 'stream' => 'literature'],
            ['username' => 'student5', 'name' => 'Khalid Ibrahim', 'email' => 'khalid.ibrahim@example.com', 'city' => 'Tripoli', 'school_name' => 'Tripoli Science Academy', 'phone' => '0955555555', 'stream' => 'science'],
            ['username' => 'student6', 'name' => 'Noor Ahmed', 'email' => 'noor.ahmed@example.com', 'city' => 'Derna', 'school_name' => 'Derna High School', 'phone' => '0966666666', 'stream' => 'literature'],
            ['username' => 'student7', 'name' => 'Youssef Salem', 'email' => 'youssef.salem@example.com', 'city' => 'Tobruk', 'school_name' => 'Tobruk Secondary', 'phone' => '0977777777', 'stream' => 'science'],
            ['username' => 'student8', 'name' => 'Sara Mohammed', 'email' => 'sara.mohammed@example.com', 'city' => 'Benghazi', 'school_name' => 'Al-Noor High School', 'phone' => '0988888888', 'stream' => 'literature'],
            ['username' => 'student9', 'name' => 'Adam Farouk', 'email' => 'adam.farouk@example.com', 'city' => 'Zliten', 'school_name' => 'Zliten Academy', 'phone' => '0999999999', 'stream' => 'science'],
            ['username' => 'student10', 'name' => 'Hana Rashid', 'email' => 'hana.rashid@example.com', 'city' => 'Tripoli', 'school_name' => 'Al-Andalus School', 'phone' => '0901111111', 'stream' => 'literature'],
        ];

        foreach ($moreStudents as $s) {
            $stream = $s['stream'] === 'science' ? $scienceStream : $literatureStream;
            $user = User::updateOrCreate(
                ['username' => $s['username']],
                [
                    'name' => $s['name'],
                    'role' => 'student',
                    'password' => Hash::make('password'),
                    'status' => 'approve',
                ]
            );
            Student::updateOrCreate(
                ['email' => $s['email']],
                [
                    'user_id' => $user->id,
                    'email' => $s['email'],
                    'city' => $s['city'],
                    'school_name' => $s['school_name'],
                    'phone_number' => $s['phone'],
                    'stream_id' => $stream->id,
                ]
            );
        }

        // Create center users (10 total)
        $centerUsers = [
            ['username' => 'center', 'name' => 'Education Center'],
            ['username' => 'center2', 'name' => 'Benghazi Learning Hub'],
            ['username' => 'center3', 'name' => 'Tripoli Excellence Center'],
            ['username' => 'center4', 'name' => 'Misrata Science Academy'],
            ['username' => 'center5', 'name' => 'Derna Education Center'],
            ['username' => 'center6', 'name' => 'Tobruk Study Center'],
            ['username' => 'center7', 'name' => 'Zliten Knowledge Center'],
            ['username' => 'center8', 'name' => 'Al-Bayda Learning Center'],
            ['username' => 'center9', 'name' => 'Sabha Education Hub'],
            ['username' => 'center10', 'name' => 'Sirte Training Center'],
        ];

        foreach ($centerUsers as $c) {
            User::updateOrCreate(
                ['username' => $c['username']],
                [
                    'name' => $c['name'],
                    'role' => 'center',
                    'password' => Hash::make('password'),
                    'status' => 'approve',
                ]
            );
        }

        $this->command->info('Users seeded successfully.');
        $this->command->info('Admin: username=admin, password=0');
        $this->command->info('Students: username=student|student_lit|student3-10, password=password');
        $this->command->info('Centers: username=center|center2-10, password=password');
    }
}

