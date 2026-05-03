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
        $centerData = [
            'center' => [
                'description' => 'A leading educational center providing high-quality courses for students.',
                'location' => 'Benghazi, Libya',
                'phone_number' => '0912345679',
            ],
            'center2' => [
                'description' => 'Benghazi Learning Hub offers science and literature programs.',
                'location' => 'Benghazi, Libya',
                'phone_number' => '0912345680',
            ],
            'center3' => [
                'description' => 'Tripoli Excellence Center for advanced studies.',
                'location' => 'Tripoli, Libya',
                'phone_number' => '0912345681',
            ],
            'center4' => [
                'description' => 'Misrata Science Academy specializing in STEM education.',
                'location' => 'Misrata, Libya',
                'phone_number' => '0912345682',
            ],
            'center5' => [
                'description' => 'Derna Education Center serving the eastern region.',
                'location' => 'Derna, Libya',
                'phone_number' => '0912345683',
            ],
            'center6' => [
                'description' => 'Tobruk Study Center for exam preparation.',
                'location' => 'Tobruk, Libya',
                'phone_number' => '0912345684',
            ],
            'center7' => [
                'description' => 'Zliten Knowledge Center for secondary education.',
                'location' => 'Zliten, Libya',
                'phone_number' => '0912345685',
            ],
            'center8' => [
                'description' => 'Al-Bayda Learning Center in the Green Mountains.',
                'location' => 'Al-Bayda, Libya',
                'phone_number' => '0912345686',
            ],
            'center9' => [
                'description' => 'Sabha Education Hub for southern Libya.',
                'location' => 'Sabha, Libya',
                'phone_number' => '0912345687',
            ],
            'center10' => [
                'description' => 'Sirte Training Center for vocational and academic courses.',
                'location' => 'Sirte, Libya',
                'phone_number' => '0912345688',
            ],
        ];

        foreach ($centerData as $username => $data) {
            $centerUser = User::where('username', $username)->where('role', 'center')->first();
            if (!$centerUser) {
                $this->command->warn("Center user '{$username}' not found. Run UserSeeder first.");
                continue;
            }
            Center::updateOrCreate(
                ['user_id' => $centerUser->id],
                [
                    'user_id' => $centerUser->id,
                    'description' => $data['description'],
                    'location' => $data['location'],
                    'phone_number' => $data['phone_number'],
                    'img_url' => null,
                ]
            );
        }

        $this->command->info('Centers seeded successfully.');
    }
}

