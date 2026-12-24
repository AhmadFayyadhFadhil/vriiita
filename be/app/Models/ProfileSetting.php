<?php

namespace App\Models;

use App\Services\MediaService;
use Illuminate\Database\Eloquent\Model;

class ProfileSetting extends Model
{
    protected $guarded = ['id'];

    protected $casts = [
        'is_verified_badge' => 'boolean',
        'support_badge_enabled' => 'boolean',
        'support_badge_count' => 'integer',
        'stats' => 'array',
        'currently' => 'array',
        'traits' => 'array',
        'education' => 'array',
        'lanyard' => 'array',
    ];

    protected $appends = ['hero_image_url', 'avatar_url', 'lanyard_photo_url', 'resume_url'];

    public function getHeroImageUrlAttribute(): ?string
    {
        return MediaService::url($this->hero_image_path);
    }

    public function getAvatarUrlAttribute(): ?string
    {
        return MediaService::url($this->avatar_path);
    }

    public function getLanyardPhotoUrlAttribute(): ?string
    {
        return MediaService::url($this->lanyard_photo_path);
    }

    public function getResumeUrlAttribute(): ?string
    {
        return MediaService::url($this->resume_path);
    }
}
