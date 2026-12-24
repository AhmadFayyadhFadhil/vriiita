<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('profile_settings', function (Blueprint $table) {
            $table->string('lanyard_photo_path')->nullable()->after('avatar_path');
            $table->json('lanyard')->nullable()->after('education');
        });
    }

    public function down(): void
    {
        Schema::table('profile_settings', function (Blueprint $table) {
            $table->dropColumn(['lanyard_photo_path', 'lanyard']);
        });
    }
};
