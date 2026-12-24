<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('profile_settings', function (Blueprint $table) {
            $table->id();
            $table->string('full_name')->default('Your Name');
            $table->string('display_name')->default('VRITA');
            $table->string('monogram', 8)->default('V');
            $table->string('hero_outline_text')->default('PORTFOLIO SHOWCASE');
            $table->string('hero_image_path')->nullable();
            $table->string('avatar_path')->nullable();
            $table->boolean('is_verified_badge')->default(true);
            $table->text('bio')->nullable();
            $table->string('location')->nullable();
            $table->string('availability_text')->nullable();
            $table->string('email')->nullable();
            $table->string('github_url')->nullable();
            $table->string('linkedin_url')->nullable();
            $table->string('instagram_url')->nullable();
            $table->string('resume_path')->nullable();
            $table->string('default_theme', 10)->default('dark');
            $table->boolean('support_badge_enabled')->default(true);
            $table->string('support_badge_label')->default('Support');
            $table->unsignedInteger('support_badge_count')->default(300);
            $table->string('support_badge_url')->nullable();
            $table->json('stats')->nullable();
            $table->json('currently')->nullable();
            $table->json('traits')->nullable();
            $table->timestamps();
        });

        Schema::create('section_contents', function (Blueprint $table) {
            $table->id();
            $table->string('section_key')->unique();
            $table->string('eyebrow')->nullable();
            $table->string('title')->nullable();
            $table->text('subtitle')->nullable();
            $table->string('cta_label')->nullable();
            $table->string('cta_url')->nullable();
            $table->timestamps();
        });

        Schema::create('projects', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('slug')->unique();
            $table->string('category', 20)->default('technical'); // technical | digital
            $table->text('summary');
            $table->longText('description')->nullable();
            $table->string('framework_badge')->nullable();
            $table->json('tech_icons')->nullable();
            $table->string('thumbnail_path')->nullable();
            $table->string('live_url')->nullable();
            $table->string('repo_url')->nullable();
            $table->boolean('is_featured')->default(false);
            $table->boolean('is_active')->default(true);
            $table->integer('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('capabilities', function (Blueprint $table) {
            $table->id();
            $table->string('number_label', 10)->default('01');
            $table->string('title');
            $table->text('description');
            $table->string('icon_name')->default('code');
            $table->json('skills')->nullable();
            $table->boolean('is_active')->default(true);
            $table->integer('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('tech_tools', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('icon_path')->nullable();
            $table->string('icon_key')->default('code');
            $table->string('category')->nullable();
            $table->boolean('is_active')->default(true);
            $table->integer('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('awards', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('issuer')->nullable();
            $table->string('year', 20)->nullable();
            $table->text('description')->nullable();
            $table->string('icon_name')->default('trophy');
            $table->string('certificate_url')->nullable();
            $table->string('certificate_file_path')->nullable();
            $table->boolean('is_active')->default(true);
            $table->integer('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('award_photos', function (Blueprint $table) {
            $table->id();
            $table->string('image_path');
            $table->string('caption')->nullable();
            $table->boolean('is_active')->default(true);
            $table->integer('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('trainings', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('organizer')->nullable();
            $table->string('date_label')->nullable();
            $table->text('description')->nullable();
            $table->string('image_path')->nullable();
            $table->string('badge_label')->nullable();
            $table->string('certificate_url')->nullable();
            $table->string('certificate_file_path')->nullable();
            $table->boolean('is_active')->default(true);
            $table->integer('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('contact_messages', function (Blueprint $table) {
            $table->id();
            $table->string('full_name');
            $table->string('email');
            $table->text('message');
            $table->boolean('is_read')->default(false);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('contact_messages');
        Schema::dropIfExists('trainings');
        Schema::dropIfExists('award_photos');
        Schema::dropIfExists('awards');
        Schema::dropIfExists('tech_tools');
        Schema::dropIfExists('capabilities');
        Schema::dropIfExists('projects');
        Schema::dropIfExists('section_contents');
        Schema::dropIfExists('profile_settings');
    }
};
