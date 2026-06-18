<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        User::create([
            'name' => 'Administrator',
            'username' => 'admin',
            'password' => bcrypt('password'),
        ]);

        \App\Models\Setting::create([
            'election_status' => 'pending',
            'start_time' => null,
            'end_time' => null,
        ]);
    }
}
