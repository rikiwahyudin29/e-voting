<?php

namespace App\Http\Controllers;

use App\Models\Candidate;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class CandidateController extends Controller
{
    public function index()
    {
        $candidates = Candidate::orderBy('candidate_number')->get();
        return Inertia::render('Admin/Candidates/Index', [
            'candidates' => $candidates
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Candidates/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'candidate_number' => 'required|integer|unique:candidates',
            'name' => 'required|string|max:255',
            'vision' => 'required|string',
            'mission' => 'required|string',
            'photo' => 'nullable|image|max:2048',
        ]);

        $data = $request->except('photo');

        if ($request->hasFile('photo')) {
            $path = $request->file('photo')->store('candidates', 'public');
            $data['photo_path'] = $path;
        }

        Candidate::create($data);

        return redirect()->route('candidates.index')->with('success', 'Kandidat berhasil ditambahkan.');
    }

    public function edit(Candidate $candidate)
    {
        return Inertia::render('Admin/Candidates/Edit', [
            'candidate' => $candidate
        ]);
    }

    public function update(Request $request, Candidate $candidate)
    {
        $request->validate([
            'candidate_number' => 'required|integer|unique:candidates,candidate_number,' . $candidate->id,
            'name' => 'required|string|max:255',
            'vision' => 'required|string',
            'mission' => 'required|string',
            'photo' => 'nullable|image|max:2048',
        ]);

        $data = $request->except('photo');

        if ($request->hasFile('photo')) {
            if ($candidate->photo_path) {
                Storage::disk('public')->delete($candidate->photo_path);
            }
            $path = $request->file('photo')->store('candidates', 'public');
            $data['photo_path'] = $path;
        }

        $candidate->update($data);

        return redirect()->route('candidates.index')->with('success', 'Kandidat berhasil diperbarui.');
    }

    public function destroy(Candidate $candidate)
    {
        if ($candidate->photo_path) {
            Storage::disk('public')->delete($candidate->photo_path);
        }
        $candidate->delete();

        return redirect()->route('candidates.index')->with('success', 'Kandidat berhasil dihapus.');
    }
}
