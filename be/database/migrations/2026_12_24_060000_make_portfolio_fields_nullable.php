<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('projects', function (Blueprint $table) {
            $table->string('title')->nullable()->change();
            $table->text('summary')->nullable()->change();
        });

        Schema::table('capabilities', function (Blueprint $table) {
            $table->string('title')->nullable()->change();
            $table->text('description')->nullable()->change();
        });

        Schema::table('tech_tools', function (Blueprint $table) {
            $table->string('name')->nullable()->change();
        });

        Schema::table('awards', function (Blueprint $table) {
            $table->string('title')->nullable()->change();
        });

        Schema::table('trainings', function (Blueprint $table) {
            $table->string('title')->nullable()->change();
        });
    }

    public function down(): void
    {
        // Keep nullable on rollback to avoid losing partial draft records
    }
};
