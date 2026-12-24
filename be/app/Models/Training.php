<?php

namespace App\Models;

use App\Services\MediaService;
use Illuminate\Database\Eloquent\Model;

class Training extends Model
{
    protected $guarded = ['id'];

    protected $casts = [
        'is_active' => 'boolean',
        'sort_order' => 'integer',
    ];

    protected $appends = ['image_url', 'certificate_file_url'];

    public function getImageUrlAttribute(): ?string
    {
        return MediaService::url($this->image_path);
    }

    public function getCertificateFileUrlAttribute(): ?string
    {
        return MediaService::url($this->certificate_file_path);
    }
}
