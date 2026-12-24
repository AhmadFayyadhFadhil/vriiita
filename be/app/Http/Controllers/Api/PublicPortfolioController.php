<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Award;
use App\Models\AwardPhoto;
use App\Models\Capability;
use App\Models\ContactMessage;
use App\Models\ProfileSetting;
use App\Models\Project;
use App\Models\SectionContent;
use App\Models\TechTool;
use App\Models\Training;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Storage;

class PublicPortfolioController extends Controller
{
    public function index()
    {
        $payload = Cache::remember('portfolio_public_payload', 600, function () {
            return [
                'profile' => ProfileSetting::first(),
                'sections' => SectionContent::all()->keyBy('section_key'),
                'featured_projects' => Project::where('is_active', true)
                    ->where('is_featured', true)
                    ->orderBy('sort_order')
                    ->orderByDesc('id')
                    ->get(),
                'capabilities' => Capability::where('is_active', true)->orderBy('sort_order')->get(),
                'tools' => TechTool::where('is_active', true)->orderBy('sort_order')->get(),
                'awards' => Award::where('is_active', true)->orderBy('sort_order')->get(),
                'award_photos' => AwardPhoto::where('is_active', true)->orderBy('sort_order')->get(),
                'trainings' => Training::where('is_active', true)->orderBy('sort_order')->get(),
            ];
        });

        return response()->json($payload);
    }

    public function projects(Request $request)
    {
        $query = Project::where('is_active', true)->orderBy('sort_order')->orderByDesc('id');
        if ($request->filled('category') && in_array($request->category, ['technical', 'digital'], true)) {
            $query->where('category', $request->category);
        }

        return response()->json(['data' => $query->get()]);
    }

    public function showProject(string $slug)
    {
        $project = Project::where('is_active', true)->where('slug', $slug)->firstOrFail();

        return response()->json(['data' => $project]);
    }

    public function downloadResume()
    {
        $profile = ProfileSetting::first();
        if (! $profile?->resume_path || ! Storage::disk('public')->exists($profile->resume_path)) {
            return response()->json(['message' => 'File CV belum tersedia.'], 404);
        }

        return Storage::disk('public')->download($profile->resume_path, 'Resume-' . str_replace(' ', '-', $profile->display_name) . '.pdf');
    }

    public function heroImage()
    {
        $profile = ProfileSetting::first();
        if (! $profile?->hero_image_path || ! Storage::disk('public')->exists($profile->hero_image_path)) {
            return response()->json(['message' => 'Hero image belum tersedia.'], 404);
        }

        $fullPath = Storage::disk('public')->path($profile->hero_image_path);
        return response()->file($fullPath);
    }

    public function storeMessage(Request $request)
    {
        $validated = $request->validate([
            'full_name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:160'],
            'message' => ['required', 'string', 'max:3000'],
        ]);

        $msg = ContactMessage::create($validated);

        return response()->json([
            'message' => 'Pesan berhasil terkirim!',
            'data' => $msg,
        ], 201);
    }

    public function incrementSupport()
    {
        $profile = ProfileSetting::first();
        if (! $profile) {
            return response()->json(['count' => 0]);
        }

        $profile->increment('support_badge_count');
        Cache::forget('portfolio_public_payload');

        return response()->json(['count' => $profile->fresh()->support_badge_count]);
    }
}
