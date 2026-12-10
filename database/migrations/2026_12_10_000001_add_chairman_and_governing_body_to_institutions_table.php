<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('institutions', function (Blueprint $table): void {
            $table->string('chairman_name_en')->nullable()->after('headmaster_speech');
            $table->string('chairman_name_bn')->nullable()->after('chairman_name_en');
            $table->string('chairman_photo_path')->nullable()->after('chairman_name_bn');
            $table->text('chairman_speech')->nullable()->after('chairman_photo_path');
            $table->text('vision_en')->nullable()->after('about_bn');
            $table->text('vision_bn')->nullable()->after('vision_en');
            $table->text('mission_en')->nullable()->after('vision_bn');
            $table->text('mission_bn')->nullable()->after('mission_en');
            $table->json('governing_body')->nullable()->after('chairman_speech');
        });
    }

    public function down(): void
    {
        Schema::table('institutions', function (Blueprint $table): void {
            $table->dropColumn([
                'chairman_name_en',
                'chairman_name_bn',
                'chairman_photo_path',
                'chairman_speech',
                'vision_en',
                'vision_bn',
                'mission_en',
                'mission_bn',
                'governing_body',
            ]);
        });
    }
};
