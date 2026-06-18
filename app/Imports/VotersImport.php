<?php

namespace App\Imports;

use App\Models\Voter;
use Illuminate\Support\Str;
use Maatwebsite\Excel\Concerns\ToModel;
use Maatwebsite\Excel\Concerns\WithHeadingRow;

class VotersImport implements ToModel, WithHeadingRow
{
    public function model(array $row)
    {
        // Adjust these keys based on the expected headers in the Excel file
        // e.g., 'nisn', 'nama_lengkap', 'kelas'
        $nisn = $row['nisn'] ?? $row['NISN'] ?? null;
        $name = $row['nama'] ?? $row['nama_lengkap'] ?? $row['Nama Lengkap'] ?? $row['name'] ?? null;
        $class = $row['kelas'] ?? $row['Kelas'] ?? clone $row['class'] ?? null;

        if (!$name || !$class) {
            return null; // Skip rows without name or class
        }

        return new Voter([
            'nisn' => $nisn,
            'name' => $name,
            'class' => $class,
            'login_code' => $this->generateUniqueCode(),
        ]);
    }

    private function generateUniqueCode()
    {
        do {
            $code = strtoupper(Str::random(7));
        } while (Voter::where('login_code', $code)->exists());

        return $code;
    }
}
