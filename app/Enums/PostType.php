<?php

namespace App\Enums;

enum PostType: string
{
    case NOTICE = 'notice';
    case BLOG = 'blog';
    case ACTIVITY = 'activity';
    case ACHIEVEMENT = 'achievement';
    case GALLERY = 'gallery';
    case EVENT = 'event';

    public function label(): string
    {
        return match ($this) {
            self::NOTICE => 'Notice',
            self::BLOG => 'Blog',
            self::ACTIVITY => 'Activity',
            self::ACHIEVEMENT => 'Achievement',
            self::GALLERY => 'Gallery',
            self::EVENT => 'Event',
        };
    }

    public function pluralLabel(): string
    {
        return match ($this) {
            self::NOTICE => 'Notices',
            self::BLOG => 'Blog',
            self::ACTIVITY => 'Activities',
            self::ACHIEVEMENT => 'Achievements',
            self::GALLERY => 'Gallery',
            self::EVENT => 'Events',
        };
    }
}
