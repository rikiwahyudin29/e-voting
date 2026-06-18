<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', [\App\Http\Controllers\VoterAuthController::class, 'showLoginForm'])->name('home');

// Voter Routes (Public & Session Based)
Route::get('/voter/login', [\App\Http\Controllers\VoterAuthController::class, 'showLoginForm'])->name('voter.login');
Route::post('/voter/login', [\App\Http\Controllers\VoterAuthController::class, 'login'])->name('voter.login.post');
Route::post('/voter/logout', [\App\Http\Controllers\VoterAuthController::class, 'logout'])->name('voter.logout');

Route::get('/voting', [\App\Http\Controllers\VotingController::class, 'index'])->name('voting.index');
Route::post('/voting', [\App\Http\Controllers\VotingController::class, 'store'])->name('voting.store');
Route::get('/voting/success', [\App\Http\Controllers\VotingController::class, 'success'])->name('voting.success');
Route::get('/voting/quick-count', [\App\Http\Controllers\VotingController::class, 'quickCount'])->name('voting.quickCount');

Route::get('/dashboard', function () {
    $totalVoters = \App\Models\Voter::count();
    $hasVoted = \App\Models\Voter::where('has_voted', true)->count();
    $notVoted = $totalVoters - $hasVoted;
    $candidates = \App\Models\Candidate::withCount('votes')->orderBy('candidate_number')->get();

    return Inertia::render('Dashboard', [
        'stats' => [
            'totalVoters' => $totalVoters,
            'hasVoted' => $hasVoted,
            'notVoted' => $notVoted,
        ],
        'candidates' => $candidates,
    ]);
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::resource('candidates', \App\Http\Controllers\CandidateController::class);

    Route::resource('voters', \App\Http\Controllers\VoterController::class)->except(['create', 'show', 'edit']);
    Route::post('voters/import', [\App\Http\Controllers\VoterController::class, 'import'])->name('voters.import');
    Route::post('voters/destroy-all', [\App\Http\Controllers\VoterController::class, 'destroyAll'])->name('voters.destroyAll');
    Route::get('voters/template', [\App\Http\Controllers\VoterController::class, 'downloadTemplate'])->name('voters.template');

    Route::get('/settings', [\App\Http\Controllers\SettingController::class, 'index'])->name('settings.index');
    Route::post('/settings', [\App\Http\Controllers\SettingController::class, 'update'])->name('settings.update');

    Route::prefix('reports')->name('reports.')->group(function () {
        Route::get('/berita-acara', [\App\Http\Controllers\ReportController::class, 'beritaAcara'])->name('berita_acara');
        Route::get('/hasil-pemilihan', [\App\Http\Controllers\ReportController::class, 'hasilPemilihan'])->name('hasil_pemilihan');
        Route::get('/kartu-pemilih', [\App\Http\Controllers\ReportController::class, 'kartuPemilih'])->name('kartu_pemilih');
        Route::get('/daftar-hadir', [\App\Http\Controllers\ReportController::class, 'daftarHadir'])->name('daftar_hadir');
    });
});

require __DIR__.'/auth.php';
