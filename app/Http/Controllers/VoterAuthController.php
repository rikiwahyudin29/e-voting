<?php

namespace App\Http\Controllers;

use App\Models\Voter;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\RateLimiter;
use Inertia\Inertia;
use Carbon\Carbon;

class VoterAuthController extends Controller
{
    public function showLoginForm()
    {
        // If already logged in as voter, redirect to voting page
        if (session()->has('voter_id')) {
            return redirect()->route('voting.index');
        }

        return Inertia::render('Voter/Login');
    }

    public function login(Request $request)
    {
        // Rate Limiting: Max 5 attempts per minute per IP
        $throttleKey = 'voter-login:' . $request->ip();

        if (RateLimiter::tooManyAttempts($throttleKey, 5)) {
            $seconds = RateLimiter::availableIn($throttleKey);
            return back()->withErrors([
                'login_code' => "Terlalu banyak percobaan. Silakan coba lagi dalam {$seconds} detik.",
            ]);
        }

        $request->validate([
            'login_code' => 'required|string|size:7',
        ], [
            'login_code.required' => 'Kode login harus diisi.',
            'login_code.size' => 'Kode login harus 7 karakter.',
        ]);

        $voter = Voter::where('login_code', strtoupper($request->login_code))->first();

        if (!$voter) {
            // Hit the rate limiter
            RateLimiter::hit($throttleKey, 60);

            return back()->withErrors([
                'login_code' => 'Kode login tidak ditemukan. Pastikan Anda mengetik dengan benar.',
            ]);
        }

        // Check if election is active based on settings
        $settings = Setting::first();
        if ($settings) {
            if ($settings->election_status === 'closed') {
                return back()->withErrors(['login_code' => 'Pemilihan sudah ditutup.']);
            }
            
            // If status is not explicitly 'active' (meaning it relies on time), check the time
            if ($settings->election_status !== 'active') {
                $now = Carbon::now();
                if ($settings->start_time && $now->lt($settings->start_time)) {
                    return back()->withErrors(['login_code' => 'Pemilihan belum dimulai. Jadwal: ' . $settings->start_time->format('d M Y H:i')]);
                }
                if ($settings->end_time && $now->gt($settings->end_time)) {
                    return back()->withErrors(['login_code' => 'Pemilihan sudah berakhir pada ' . $settings->end_time->format('d M Y H:i')]);
                }
            }
        }

        // Check if voter has already voted
        if ($voter->has_voted) {
            // Rate limit brute-forcing already-voted tokens
            RateLimiter::hit($throttleKey, 60);

            return back()->withErrors([
                'login_code' => 'Kode ini sudah digunakan untuk memilih. Anda tidak dapat memilih dua kali.',
            ]);
        }

        // Clear rate limiter on success
        RateLimiter::clear($throttleKey);

        // Security: Regenerate session to prevent session fixation attacks
        $request->session()->regenerate();

        // Login the voter using session
        session(['voter_id' => $voter->id]);

        return redirect()->route('voting.index');
    }

    public function logout(Request $request)
    {
        // Security: completely destroy session and regenerate token
        $request->session()->forget('voter_id');
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        
        return redirect()->route('voter.login');
    }
}
