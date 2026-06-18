<?php

namespace App\Http\Controllers;

use App\Models\Voter;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Str;

class VoterController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->input('search');
        $status = $request->input('status', 'all'); // all, voted, not_voted
        
        $voters = Voter::when($search, function($query, $search) {
            $query->where(function($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('nisn', 'like', "%{$search}%")
                  ->orWhere('class', 'like', "%{$search}%");
            });
        })->when($status !== 'all', function($query) use ($status) {
            if ($status === 'voted') {
                $query->where('has_voted', true);
            } else if ($status === 'not_voted') {
                $query->where('has_voted', false);
            }
        })->latest()->paginate(50)->withQueryString();

        return Inertia::render('Admin/Voters/Index', [
            'voters' => $voters,
            'filters' => [
                'search' => $search,
                'status' => $status,
            ]
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'nisn' => 'nullable|string|max:20',
            'name' => 'required|string|max:255',
            'class' => 'required|string|max:50',
        ]);

        Voter::create([
            'nisn' => $request->nisn,
            'name' => $request->name,
            'class' => $request->class,
            'login_code' => $this->generateUniqueCode(),
        ]);

        return redirect()->back()->with('success', 'Pemilih berhasil ditambahkan.');
    }

    public function update(Request $request, Voter $voter)
    {
        $request->validate([
            'nisn' => 'nullable|string|max:20',
            'name' => 'required|string|max:255',
            'class' => 'required|string|max:50',
        ]);

        $voter->update($request->only('nisn', 'name', 'class'));

        return redirect()->back()->with('success', 'Data pemilih berhasil diperbarui.');
    }

    public function destroy(Voter $voter)
    {
        $voter->delete();
        return redirect()->back()->with('success', 'Pemilih berhasil dihapus.');
    }

    public function destroyAll()
    {
        Voter::truncate();
        return redirect()->back()->with('success', 'Semua data pemilih berhasil dikosongkan.');
    }

    public function import(Request $request)
    {
        $request->validate([
            'file' => 'required|file|mimes:xlsx,xls'
        ]);

        try {
            \Maatwebsite\Excel\Facades\Excel::import(new \App\Imports\VotersImport, $request->file('file'));
            return redirect()->back()->with('success', 'Data pemilih berhasil diimport dari Excel.');
        } catch (\Exception $e) {
            return redirect()->back()->with('error', 'Gagal mengimport Excel: ' . $e->getMessage());
        }
    }

    public function downloadTemplate()
    {
        // Instead of generating manually, we can just download a file from public storage
        // Or if we don't have one, we can generate a simple one. For simplicity, we just generate a CSV that Excel can read,
        // but since user specifically wants XLSX, we can generate an array export using Maatwebsite:
        
        $export = new class implements \Maatwebsite\Excel\Concerns\FromArray, \Maatwebsite\Excel\Concerns\WithHeadings {
            public function array(): array
            {
                return [
                    ['1234567890', 'Ahmad Budi', 'X RPL 1'],
                    ['0987654321', 'Siti Aminah', 'XI TKJ 2'],
                ];
            }
            public function headings(): array
            {
                return ['NISN', 'Nama Lengkap', 'Kelas'];
            }
        };

        return \Maatwebsite\Excel\Facades\Excel::download($export, 'template_pemilih.xlsx');
    }

    private function generateUniqueCode()
    {
        do {
            $code = strtoupper(Str::random(7));
        } while (Voter::where('login_code', $code)->exists());

        return $code;
    }
}
