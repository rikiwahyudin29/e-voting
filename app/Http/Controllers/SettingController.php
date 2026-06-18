<?php

namespace App\Http\Controllers;

use App\Models\Setting;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SettingController extends Controller
{
    public function index()
    {
        $settings = Setting::first() ?? Setting::create([
            'election_status' => 'pending'
        ]);

        return Inertia::render('Admin/Settings/Index', [
            'settings' => $settings
        ]);
    }

    public function update(Request $request)
    {
        $request->validate([
            'election_status' => 'required|in:pending,active,closed',
            'start_time' => 'nullable|date',
            'end_time' => 'nullable|date|after_or_equal:start_time',
            'school_name' => 'nullable|string|max:255',
            'election_year' => 'nullable|string|max:100',
            'school_logo' => 'nullable|image|max:2048', // max 2MB
        ]);

        $settings = Setting::first();
        if (!$settings) {
            $settings = new Setting();
        }

        $settings->election_status = $request->election_status;
        $settings->start_time = $request->start_time;
        $settings->end_time = $request->end_time;
        
        if ($request->has('school_name')) {
            $settings->school_name = $request->school_name;
        }
        
        if ($request->has('election_year')) {
            $settings->election_year = $request->election_year;
        }

        if ($request->hasFile('school_logo')) {
            // Delete old logo if exists
            if ($settings->school_logo && \Illuminate\Support\Facades\Storage::disk('public')->exists($settings->school_logo)) {
                \Illuminate\Support\Facades\Storage::disk('public')->delete($settings->school_logo);
            }
            $path = $request->file('school_logo')->store('logos', 'public');
            $settings->school_logo = $path;
        }

        $settings->save();

        return redirect()->back()->with('success', 'Pengaturan berhasil diperbarui.');
    }
}
