<?php

namespace App\Http\Controllers;

use App\Models\Voter;
use App\Models\Candidate;
use App\Models\Setting;
use Illuminate\Http\Request;
use Barryvdh\DomPDF\Facade\Pdf;

class ReportController extends Controller
{
    // Generate Berita Acara (Election Minutes)
    public function beritaAcara()
    {
        $totalVoters = Voter::count();
        $hasVoted = Voter::where('has_voted', true)->count();
        $notVoted = $totalVoters - $hasVoted;
        $candidates = Candidate::withCount('votes')->orderBy('candidate_number')->get();
        
        $settings = Setting::first();
        $date = now()->format('d F Y');

        $pdf = Pdf::loadView('reports.berita_acara', compact(
            'totalVoters', 'hasVoted', 'notVoted', 'candidates', 'settings', 'date'
        ));

        return $pdf->stream('Berita_Acara_Pilketos.pdf');
    }

    // Export Quick Count Results to PDF
    public function hasilPemilihan()
    {
        $totalVoters = Voter::count();
        $hasVoted = Voter::where('has_voted', true)->count();
        $candidates = Candidate::withCount('votes')->orderBy('candidate_number')->get();

        $pdf = Pdf::loadView('reports.hasil_suara', compact(
            'totalVoters', 'hasVoted', 'candidates'
        ));

        return $pdf->stream('Hasil_Perolehan_Suara.pdf');
    }

    // Print Voter Cards (Kartu Pemilih)
    public function kartuPemilih()
    {
        $voters = Voter::orderBy('class')->orderBy('name')->get();
        return view('reports.kartu_pemilih', compact('voters'));
    }

    // Print Attendance List (Daftar Hadir)
    public function daftarHadir()
    {
        $voters = Voter::orderBy('class')->orderBy('name')->get();
        $classes = $voters->groupBy('class');
        
        return view('reports.daftar_hadir', compact('classes'));
    }
}
