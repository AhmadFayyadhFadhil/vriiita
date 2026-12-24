<?php

namespace App\Models;

use App\Services\MediaService;
use Illuminate\Database\Eloquent\Model;

class Award extends Model
{
    protected $guarded = ['id'];

    protected $casts = [
        'is_active' => 'boolean',
        'sort_order' => 'integer',
    ];

    protected $appends = ['certificate_file_url'];

    public function getCertificateFileUrlAttribute(): ?string
    {
        return MediaService::url($this->certificate_file_path);
    }
}
