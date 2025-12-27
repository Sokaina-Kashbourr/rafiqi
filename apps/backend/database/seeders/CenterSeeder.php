<?php

namespace Database\Seeders;

use App\Models\Center;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CenterSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get center user
        $centerUser = User::where('username', 'center')->first();

        if (!$centerUser) {
            $this->command->error('Center user must be created first. Run UserSeeder.');
            return;
        }

        // Create center profile for the center user
        Center::updateOrCreate(
            ['user_id' => $centerUser->id],
            [
                'user_id' => $centerUser->id,
                'description' => 'A leading educational center providing high-quality courses for students.',
                'location' => 'Benghazi, Libya',
                'phone_number' => '0912345679',
                'img_url' => null,
            ]
        );

        // Create additional centers (if needed, create their users first)
        // For now, we'll just create one center associated with the existing center user

        $this->command->info('Centers seeded successfully.');
    }
}

