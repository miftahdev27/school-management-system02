<?php

namespace App\Http\Controllers;

use App\Enums\PostType;
use App\Models\ClassesAndSection;
use App\Models\FeeStructure;
use App\Models\Post;
use App\Models\Student;
use App\Models\Subject;
use App\Models\Teacher;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class LandingController extends Controller
{
    public function index(Request $request): Response|RedirectResponse
    {
        if ($user = $request->user()) {
            return redirect($user->dashboardRoute());
        }

        $stats = [
            'students' => 0,
            'teachers' => 0,
            'classes' => 0,
            'subjects' => 0,
        ];
        $notices = [];
        $teachers = [];
        $academics = [];
        $feeStructures = [];
        $activities = [];
        $news = [];
        $achievements = [];
        $gallery = [];
        $events = [];

        try {
            $stats = [
                'students' => Student::query()->where('is_active', true)->count(),
                'teachers' => Teacher::query()->where('is_active', true)->count(),
                'classes' => ClassesAndSection::query()->count(),
                'subjects' => Subject::query()->where('is_active', true)->count(),
            ];

            $notices = $this->publishedPosts(PostType::NOTICE, 10);
            $activities = $this->publishedPosts(PostType::ACTIVITY, 6);
            $news = $this->publishedPosts(PostType::BLOG, 6);
            $achievements = $this->publishedPosts(PostType::ACHIEVEMENT, 6);
            $gallery = $this->publishedPosts(PostType::GALLERY, 8);
            $events = $this->publishedPosts(PostType::EVENT, 6);

            $teachers = Teacher::query()
                ->where('is_active', true)
                ->orderBy('id')
                ->limit(8)
                ->get([
                    'id',
                    'name_en',
                    'name_bn',
                    'designation',
                    'qualification',
                    'subject_specialization',
                    'photo_path',
                ])
                ->map(fn (Teacher $teacher) => [
                    'id' => $teacher->id,
                    'name_en' => $teacher->name_en,
                    'name_bn' => $teacher->name_bn,
                    'designation' => $teacher->designation,
                    'qualification' => $teacher->qualification,
                    'subject_specialization' => $teacher->subject_specialization,
                    'photo_url' => $teacher->photoUrl(),
                ])
                ->all();

            $academics = ClassesAndSection::query()
                ->orderBy('version')
                ->orderBy('class_level')
                ->orderBy('section_name')
                ->get(['id', 'version', 'class_level', 'group_stream', 'section_name'])
                ->map(fn (ClassesAndSection $cls) => [
                    'id' => $cls->id,
                    'version' => $cls->version,
                    'class_level' => $cls->class_level,
                    'group_stream' => $cls->group_stream,
                    'section_name' => $cls->section_name,
                ])
                ->all();

            $feeStructures = FeeStructure::query()
                ->with('class:id,class_level,section_name,version')
                ->where('is_active', true)
                ->orderBy('class_id')
                ->orderBy('fee_type')
                ->limit(24)
                ->get()
                ->map(fn (FeeStructure $fee) => [
                    'id' => $fee->id,
                    'name_en' => $fee->name_en,
                    'name_bn' => $fee->name_bn,
                    'fee_type' => $fee->fee_type?->label() ?? (string) $fee->fee_type,
                    'amount' => (float) $fee->amount,
                    'class_label' => $fee->class
                        ? trim($fee->class->class_level.' '.($fee->class->section_name ?? ''))
                        : 'All Classes',
                ])
                ->all();
        } catch (\Throwable) {
            // Fresh install before migrations/seeding — render with empty data.
        }

        return Inertia::render('Landing', [
            'stats' => $stats,
            'notices' => $notices,
            'teachers' => $teachers,
            'academics' => $academics,
            'feeStructures' => $feeStructures,
            'activities' => $activities,
            'news' => $news,
            'achievements' => $achievements,
            'gallery' => $gallery,
            'events' => $events,
        ]);
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    private function publishedPosts(PostType $type, int $limit): array
    {
        return Post::query()
            ->ofType($type)
            ->published()
            ->orderByDesc('published_at')
            ->limit($limit)
            ->get()
            ->map(fn (Post $post) => $post->toPublicArray())
            ->all();
    }
}
