<?php

namespace App\Http\Controllers;

use App\Models\Voter;
use App\Models\Candidate;
use App\Models\Vote;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Carbon\Carbon;

class VotingController extends Controller
{
    private function checkElectionStatus()
    {
        $settings = Setting::first();
        if ($settings) {
            if ($settings->election_status === 'pending') return 'Pemilihan belum dimulai.';
            if ($settings->election_status === 'closed') return 'Pemilihan sudah ditutup.';
            
            $now = Carbon::now();
            if ($settings->start_time && $now->lt($settings->start_time)) {
                return 'Pemilihan belum dimulai. Jadwal: ' . $settings->start_time->format('d M Y H:i');
            }
            if ($settings->end_time && $now->gt($settings->end_time)) {
                return 'Pemilihan sudah berakhir pada ' . $settings->end_time->format('d M Y H:i');
            }
        }
        return true;
    }

    public function index()
    {
        if (!session()->has('voter_id')) {
            return redirect()->route('voter.login');
        }

        $voter = Voter::findOrFail(session('voter_id'));

        $status = $this->checkElectionStatus();
        if ($status !== true && !$voter->has_voted) {
            // Allow them to see the page but with a status message if not voted, 
            // actually if it's closed, maybe they can see results. Let's just pass it to the view.
        }

        $candidates = Candidate::orderBy('candidate_number')->get();

        return Inertia::render('Voter/Voting', [
            'voter' => $voter,
            'candidates' => $candidates,
            'electionMessage' => $status !== true ? $status : null,
        ]);
    }

    public function store(Request $request)
    {
        if (!session()->has('voter_id')) {
            return redirect()->route('voter.login');
        }

        $status = $this->checkElectionStatus();
        if ($status !== true) {
            return back()->with('error', $status);
        }

        $request->validate([
            'candidate_id' => 'required|exists:candidates,id',
        ]);

        try {
            // Database Transaction with Pessimistic Locking to prevent Race Conditions (Double Voting)
            DB::transaction(function () use ($request) {
                // Lock the voter row for update
                $voter = Voter::where('id', session('voter_id'))->lockForUpdate()->firstOrFail();

                if ($voter->has_voted) {
                    // Exception will be caught and redirected
                    throw new \Exception('Anda sudah memberikan suara. Tidak dapat memilih lebih dari satu kali.');
                }

                // Record the vote
                Vote::create([
                    'voter_id' => $voter->id,
                    'candidate_id' => $request->candidate_id,
                ]);

                // Mark voter as voted
                $voter->update(['has_voted' => true]);
            });
        } catch (\Exception $e) {
            return back()->with('error', $e->getMessage());
        } catch (\Illuminate\Database\QueryException $e) {
            // Catch database unique constraint violation (fallback security)
            return back()->with('error', 'Terjadi kesalahan atau Anda sudah pernah memilih sebelumnya.');
        }

        return redirect()->route('voting.success');
    }

    public function success()
    {
        if (!session()->has('voter_id')) {
            return redirect()->route('voter.login');
        }
        
        $voter = Voter::findOrFail(session('voter_id'));

        return Inertia::render('Voter/Success', [
            'voter' => $voter
        ]);
    }

    public function quickCount()
    {
        // Public/Voter real-time quick count
        $totalVoters = Voter::count();
        $hasVoted = Voter::where('has_voted', true)->count();
        $candidates = Candidate::withCount('votes')->orderBy('candidate_number')->get();

        return Inertia::render('Voter/QuickCount', [
            'stats' => [
                'totalVoters' => $totalVoters,
                'hasVoted' => $hasVoted,
            ],
            'candidates' => $candidates,
        ]);
    }
}
