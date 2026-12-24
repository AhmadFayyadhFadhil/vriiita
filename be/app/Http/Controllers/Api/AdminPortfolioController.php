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
use App\Services\MediaService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Str;

class AdminPortfolioController extends Controller
{
    private function clearCache(): void
    {
        Cache::forget('portfolio_public_payload');
    }
    public function dashboard()
    {
        return response()->json([
            'projects_count' => Project::count(),
            'awards_count' => Award::count(),
            'trainings_count' => Training::count(),
            'unread_messages_count' => ContactMessage::where('is_read', false)->count(),
        ]);
    }

    // Profile & Hero
    public function getProfile()
    {
        return response()->json(['profile' => ProfileSetting::firstOrCreate([])]);
    }

    public function updateProfile(Request $request)
    {
        $profile = ProfileSetting::firstOrCreate([]);

        $request->validate([
            'hero_image' => ['nullable', 'image', 'max:5120'],
            'avatar' => ['nullable', 'image', 'max:4096'],
            'lanyard_photo' => ['nullable', 'image', 'max:4096'],
            'resume_file' => ['nullable', 'mimes:pdf', 'max:10240'],
            'default_theme' => ['nullable', 'in:dark,light'],
        ]);

        $fields = [
            'full_name', 'display_name', 'monogram', 'hero_outline_text',
            'bio', 'location', 'availability_text', 'email',
            'github_url', 'linkedin_url', 'instagram_url', 'default_theme',
            'support_badge_label', 'support_badge_url',
        ];

        foreach ($fields as $field) {
            if ($request->has($field)) {
                $profile->{$field} = $request->input($field);
            }
        }

        if ($request->has('is_verified_badge')) {
            $profile->is_verified_badge = $request->boolean('is_verified_badge');
        }
        if ($request->has('support_badge_enabled')) {
            $profile->support_badge_enabled = $request->boolean('support_badge_enabled');
        }
        if ($request->has('support_badge_count')) {
            $profile->support_badge_count = (int) $request->input('support_badge_count');
        }

        foreach (['stats', 'currently', 'traits', 'education', 'lanyard'] as $jsonField) {
            if ($request->has($jsonField)) {
                $raw = $request->input($jsonField);
                $profile->{$jsonField} = is_string($raw) ? json_decode($raw, true) : $raw;
            }
        }

        if ($request->hasFile('hero_image')) {
            $profile->hero_image_path = MediaService::replace($request->file('hero_image'), $profile->hero_image_path, 'profile');
        }
        if ($request->hasFile('avatar')) {
            $profile->avatar_path = MediaService::replace($request->file('avatar'), $profile->avatar_path, 'profile');
        }
        if ($request->hasFile('lanyard_photo')) {
            $profile->lanyard_photo_path = MediaService::replace($request->file('lanyard_photo'), $profile->lanyard_photo_path, 'lanyard');
        }
        if ($request->boolean('remove_lanyard_photo')) {
            MediaService::delete($profile->lanyard_photo_path);
            $profile->lanyard_photo_path = null;
        }
        if ($request->hasFile('resume_file')) {
            $profile->resume_path = MediaService::replace($request->file('resume_file'), $profile->resume_path, 'resume');
        }

        $profile->save();
        $this->clearCache();

        return response()->json(['message' => 'Profil berhasil diperbarui.', 'profile' => $profile->fresh()]);
    }

    // Section Copywriting
    public function getSections()
    {
        return response()->json(['sections' => SectionContent::orderBy('id')->get()]);
    }

    public function updateSections(Request $request)
    {
        $items = $request->input('sections', []);
        foreach ($items as $item) {
            if (empty($item['section_key'])) {
                continue;
            }
            SectionContent::updateOrCreate(
                ['section_key' => $item['section_key']],
                [
                    'eyebrow' => $item['eyebrow'] ?? null,
                    'title' => $item['title'] ?? null,
                    'subtitle' => $item['subtitle'] ?? null,
                    'cta_label' => $item['cta_label'] ?? null,
                    'cta_url' => $item['cta_url'] ?? null,
                ]
            );
        }

        $this->clearCache();

        return response()->json(['message' => 'Teks section diperbarui.', 'sections' => SectionContent::orderBy('id')->get()]);
    }

    // Projects CRUD
    public function listProjects()
    {
        return response()->json(['data' => Project::orderBy('sort_order')->orderByDesc('id')->get()]);
    }

    public function storeProject(Request $request)
    {
        $data = $this->validateProject($request);
        $data['slug'] = $this->uniqueSlug($data['title']);
        if ($request->hasFile('thumbnail')) {
            $data['thumbnail_path'] = MediaService::replace($request->file('thumbnail'), null, 'projects');
        }

        $project = Project::create($data);
        $this->clearCache();

        return response()->json(['data' => $project], 201);
    }

    public function updateProject(Request $request, Project $project)
    {
        $data = $this->validateProject($request);
        if ($request->hasFile('thumbnail')) {
            $data['thumbnail_path'] = MediaService::replace($request->file('thumbnail'), $project->thumbnail_path, 'projects');
        }

        $project->update($data);
        $this->clearCache();

        return response()->json(['data' => $project->fresh()]);
    }

    public function destroyProject(Project $project)
    {
        MediaService::delete($project->thumbnail_path);
        $project->delete();
        $this->clearCache();

        return response()->json(['message' => 'Deleted']);
    }

    private function validateProject(Request $request): array
    {
        $request->validate([
            'title' => ['nullable', 'string', 'max:180'],
            'category' => ['nullable', 'in:technical,digital'],
            'summary' => ['nullable', 'string'],
            'thumbnail' => ['nullable', 'image', 'max:5120'],
        ]);

        $tech = $request->input('tech_icons', []);
        if (is_string($tech)) {
            $tech = json_decode($tech, true) ?: [];
        }

        return [
            'title' => $request->input('title') ?: null,
            'category' => $request->input('category') ?: 'technical',
            'summary' => $request->input('summary') ?: null,
            'description' => $request->input('description'),
            'framework_badge' => $request->input('framework_badge'),
            'tech_icons' => $tech,
            'live_url' => $request->input('live_url'),
            'repo_url' => $request->input('repo_url'),
            'is_featured' => $request->boolean('is_featured'),
            'is_active' => $request->boolean('is_active', true),
            'sort_order' => (int) $request->input('sort_order', 0),
        ];
    }

    private function uniqueSlug(?string $title): string
    {
        $base = Str::slug($title ?: 'project') ?: 'project';
        $slug = $base;
        $i = 1;
        while (Project::where('slug', $slug)->exists()) {
            $slug = "{$base}-{$i}";
            $i++;
        }

        return $slug;
    }

    // Capabilities CRUD
    public function listCapabilities()
    {
        return response()->json(['data' => Capability::orderBy('sort_order')->get()]);
    }

    public function storeCapability(Request $request)
    {
        $data = $request->validate([
            'number_label' => ['nullable', 'string', 'max:10'],
            'title' => ['nullable', 'string', 'max:160'],
            'description' => ['nullable', 'string'],
            'icon_name' => ['nullable', 'string', 'max:40'],
            'skills' => ['nullable', 'array'],
            'is_active' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer'],
        ]);

        $cap = Capability::create($data);
        $this->clearCache();

        return response()->json(['data' => $cap], 201);
    }

    public function updateCapability(Request $request, Capability $capability)
    {
        $data = $request->validate([
            'number_label' => ['nullable', 'string', 'max:10'],
            'title' => ['nullable', 'string', 'max:160'],
            'description' => ['nullable', 'string'],
            'icon_name' => ['nullable', 'string', 'max:40'],
            'skills' => ['nullable', 'array'],
            'is_active' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer'],
        ]);
        $capability->update($data);
        $this->clearCache();

        return response()->json(['data' => $capability->fresh()]);
    }

    public function destroyCapability(Capability $capability)
    {
        $capability->delete();
        $this->clearCache();

        return response()->json(['message' => 'Deleted']);
    }

    // Tech Tools CRUD
    public function listTools()
    {
        return response()->json(['data' => TechTool::orderBy('sort_order')->get()]);
    }

    public function storeTool(Request $request)
    {
        $request->validate([
            'name' => ['nullable', 'string', 'max:80'],
            'icon_file' => ['nullable', 'image', 'max:2048'],
        ]);

        $path = $request->hasFile('icon_file')
            ? MediaService::replace($request->file('icon_file'), null, 'tools')
            : null;

        $tool = TechTool::create([
            'name' => $request->input('name') ?: null,
            'icon_key' => $request->input('icon_key', 'code'),
            'icon_path' => $path,
            'is_active' => $request->boolean('is_active', true),
            'sort_order' => (int) $request->input('sort_order', 0),
        ]);
        $this->clearCache();

        return response()->json(['data' => $tool], 201);
    }

    public function updateTool(Request $request, TechTool $tool)
    {
        $request->validate([
            'name' => ['nullable', 'string', 'max:80'],
            'icon_file' => ['nullable', 'image', 'max:2048'],
        ]);

        if ($request->hasFile('icon_file')) {
            $tool->icon_path = MediaService::replace($request->file('icon_file'), $tool->icon_path, 'tools');
        } elseif ($request->boolean('remove_icon')) {
            MediaService::delete($tool->icon_path);
            $tool->icon_path = null;
        }

        $tool->name = $request->input('name');
        $tool->icon_key = $request->input('icon_key', $tool->icon_key ?: 'code');
        if ($request->has('is_active')) {
            $tool->is_active = $request->boolean('is_active');
        }
        if ($request->has('sort_order')) {
            $tool->sort_order = (int) $request->input('sort_order');
        }
        $tool->save();
        $this->clearCache();

        return response()->json(['data' => $tool->fresh()]);
    }

    public function destroyTool(TechTool $tool)
    {
        MediaService::delete($tool->icon_path);
        $tool->delete();
        $this->clearCache();

        return response()->json(['message' => 'Deleted']);
    }

    // Awards CRUD
    public function listAwards()
    {
        return response()->json(['data' => Award::orderBy('sort_order')->get()]);
    }

    public function storeAward(Request $request)
    {
        $data = $this->validateAward($request);
        if ($request->hasFile('certificate_file')) {
            $data['certificate_file_path'] = MediaService::replace($request->file('certificate_file'), null, 'awards');
        }

        $award = Award::create($data);
        $this->clearCache();

        return response()->json(['data' => $award], 201);
    }

    public function updateAward(Request $request, Award $award)
    {
        $data = $this->validateAward($request);
        if ($request->hasFile('certificate_file')) {
            $data['certificate_file_path'] = MediaService::replace($request->file('certificate_file'), $award->certificate_file_path, 'awards');
        }
        $award->update($data);
        $this->clearCache();

        return response()->json(['data' => $award->fresh()]);
    }

    public function destroyAward(Award $award)
    {
        MediaService::delete($award->certificate_file_path);
        $award->delete();
        $this->clearCache();

        return response()->json(['message' => 'Deleted']);
    }

    private function validateAward(Request $request): array
    {
        $request->validate([
            'title' => ['nullable', 'string', 'max:180'],
            'certificate_file' => ['nullable', 'mimes:pdf,jpg,jpeg,png,webp', 'max:10240'],
        ]);

        return [
            'title' => $request->input('title'),
            'issuer' => $request->input('issuer'),
            'year' => $request->input('year'),
            'description' => $request->input('description'),
            'icon_name' => $request->input('icon_name', 'trophy'),
            'certificate_url' => $request->input('certificate_url'),
            'is_active' => $request->boolean('is_active', true),
            'sort_order' => (int) $request->input('sort_order', 0),
        ];
    }

    // Award Bento Photos
    public function listAwardPhotos()
    {
        return response()->json(['data' => AwardPhoto::orderBy('sort_order')->get()]);
    }

    public function storeAwardPhoto(Request $request)
    {
        $request->validate([
            'image' => ['required', 'image', 'max:5120'],
            'caption' => ['nullable', 'string', 'max:160'],
        ]);

        $path = MediaService::replace($request->file('image'), null, 'awards');
        $photo = AwardPhoto::create([
            'image_path' => $path,
            'caption' => $request->input('caption'),
            'is_active' => $request->boolean('is_active', true),
            'sort_order' => (int) $request->input('sort_order', 0),
        ]);
        $this->clearCache();

        return response()->json(['data' => $photo], 201);
    }

    public function updateAwardPhoto(Request $request, AwardPhoto $awardPhoto)
    {
        $request->validate([
            'image' => ['nullable', 'image', 'max:5120'],
            'caption' => ['nullable', 'string', 'max:160'],
        ]);

        if ($request->hasFile('image')) {
            $awardPhoto->image_path = MediaService::replace($request->file('image'), $awardPhoto->image_path, 'awards');
        }
        if ($request->has('caption')) {
            $awardPhoto->caption = $request->input('caption');
        }
        if ($request->has('sort_order')) {
            $awardPhoto->sort_order = (int) $request->input('sort_order');
        }
        $awardPhoto->save();
        $this->clearCache();

        return response()->json(['data' => $awardPhoto->fresh()]);
    }

    public function destroyAwardPhoto(AwardPhoto $awardPhoto)
    {
        MediaService::delete($awardPhoto->image_path);
        $awardPhoto->delete();
        $this->clearCache();

        return response()->json(['message' => 'Deleted']);
    }

    // Trainings CRUD
    public function listTrainings()
    {
        return response()->json(['data' => Training::orderBy('sort_order')->get()]);
    }

    public function storeTraining(Request $request)
    {
        $data = $this->validateTraining($request);
        if ($request->hasFile('image')) {
            $data['image_path'] = MediaService::replace($request->file('image'), null, 'trainings');
        }
        if ($request->hasFile('certificate_file')) {
            $data['certificate_file_path'] = MediaService::replace($request->file('certificate_file'), null, 'trainings');
        }

        $training = Training::create($data);
        $this->clearCache();

        return response()->json(['data' => $training], 201);
    }

    public function updateTraining(Request $request, Training $training)
    {
        $data = $this->validateTraining($request);
        if ($request->hasFile('image')) {
            $data['image_path'] = MediaService::replace($request->file('image'), $training->image_path, 'trainings');
        }
        if ($request->hasFile('certificate_file')) {
            $data['certificate_file_path'] = MediaService::replace($request->file('certificate_file'), $training->certificate_file_path, 'trainings');
        }
        $training->update($data);
        $this->clearCache();

        return response()->json(['data' => $training->fresh()]);
    }

    public function destroyTraining(Training $training)
    {
        MediaService::delete($training->image_path);
        MediaService::delete($training->certificate_file_path);
        $training->delete();
        $this->clearCache();

        return response()->json(['message' => 'Deleted']);
    }

    private function validateTraining(Request $request): array
    {
        $request->validate([
            'title' => ['nullable', 'string', 'max:200'],
            'image' => ['nullable', 'image', 'max:5120'],
            'certificate_file' => ['nullable', 'mimes:pdf,jpg,jpeg,png,webp', 'max:10240'],
        ]);

        return [
            'title' => $request->input('title'),
            'organizer' => $request->input('organizer'),
            'date_label' => $request->input('date_label'),
            'description' => $request->input('description'),
            'badge_label' => $request->input('badge_label'),
            'certificate_url' => $request->input('certificate_url'),
            'is_active' => $request->boolean('is_active', true),
            'sort_order' => (int) $request->input('sort_order', 0),
        ];
    }

    // Messages Inbox
    public function listMessages()
    {
        return response()->json(['data' => ContactMessage::latest()->get()]);
    }

    public function markMessageRead(Request $request, ContactMessage $message)
    {
        $message->update(['is_read' => $request->boolean('is_read', true)]);

        return response()->json(['data' => $message->fresh()]);
    }

    public function destroyMessage(ContactMessage $message)
    {
        $message->delete();

        return response()->json(['message' => 'Deleted']);
    }
}
