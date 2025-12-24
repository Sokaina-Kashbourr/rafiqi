<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class StreamSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $streams = [
            [
                'name' => 'science',
                'description' => 'Science stream for high school students',
            ],
            [
                'name' => 'literature',
                'description' => 'Literature stream for high school students',
            ],
        ];

        foreach ($streams as $stream) {
            \App\Models\Stream::create($stream);
        }
    }
}
