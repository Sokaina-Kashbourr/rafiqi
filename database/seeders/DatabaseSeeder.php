<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();
        
        //admin user
        User::updateOrCreate(
            ['username' => 'admin'],
            [
                'name' => 'admin',
                'role' => 'admin',
                'password' => Hash::make('password')
            ]
        );

    }
}
