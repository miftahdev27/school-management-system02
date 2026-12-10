import React, { useEffect, useMemo, useState } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import AppIcon from '@/components/AppIcon';
import AppLogo from '@/components/AppLogo';
import { useI18n } from '@/composables/useI18n';
import { useTheme } from '@/composables/useTheme';

interface GoverningBodyMember {
    name_en: string;
    name_bn?: string | null;
    designation: string;
    qualification?: string | null;
    phone?: string | null;
}

interface SharedSchool {
    name_en?: string | null;
    name_bn?: string | null;
    brand_name_en?: string | null;
    brand_name_bn?: string | null;
    eiin_number?: string | number | null;
    board_affiliation?: string | null;
    mpo_status?: boolean;
    established_year?: string | number | null;
    address?: string | null;
    phone?: string | null;
    email?: string | null;
    website?: string | null;
    office_hours?: string | null;
    headmaster_name_en?: string | null;
    headmaster_name_bn?: string | null;
    headmaster_photo_url?: string | null;
    headmaster_speech?: string | null;
    chairman_name_en?: string | null;
    chairman_name_bn?: string | null;
    chairman_photo_url?: string | null;
    chairman_speech?: string | null;
    governing_body?: GoverningBodyMember[];
    hero_tagline?: string | null;
    about_en?: string | null;
    about_bn?: string | null;
    vision_en?: string | null;
    vision_bn?: string | null;
    mission_en?: string | null;
    mission_bn?: string | null;
    admission_info?: string | null;
    admission_guidelines?: string | null;
    fee_notes?: string | null;
    lab_facilities?: string | null;
    school_facilities?: string | null;
    contact_intro?: string | null;
    footer_tagline?: string | null;
    logo_url?: string | null;
}

interface PublicPost {
    id: number;
    type: string;
    title_en: string;
    title_bn?: string | null;
    slug: string;
    body: string;
    cover_image_url?: string | null;
    has_attachment?: boolean;
    attachment_url?: string | null;
    attachment_name?: string | null;
    published_at?: string | null;
    excerpt?: string | null;
}

interface PublicTeacher {
    id: number;
    name_en: string;
    name_bn?: string | null;
    designation: string;
    qualification?: string | null;
    subject_specialization?: string | null;
    photo_url?: string | null;
}

interface AcademicRow {
    id: number;
    version: string;
    class_level: string;
    group_stream?: string | null;
    section_name: string;
}

interface FeeRow {
    id: number;
    name_en: string;
    name_bn?: string | null;
    fee_type: string;
    amount: number;
    class_label: string;
}

interface LandingProps {
    stats: {
        students: number;
        teachers?: number;
        classes?: number;
        subjects?: number;
    };
    notices?: PublicPost[];
    teachers?: PublicTeacher[];
    academics?: AcademicRow[];
    feeStructures?: FeeRow[];
    activities?: PublicPost[];
    news?: PublicPost[];
    achievements?: PublicPost[];
    gallery?: PublicPost[];
    events?: PublicPost[];
}

const NAV_LINKS = [
    { href: '#about', en: 'About', bn: 'পরিচিতি' },
    { href: '#academics', en: 'Academics', bn: 'একাডেমিক' },
    { href: '#teachers', en: 'Teachers', bn: 'শিক্ষকমণ্ডলী' },
    { href: '#achievements', en: 'Achievements', bn: 'অর্জন' },
    { href: '#admissions', en: 'Admissions', bn: 'ভর্তি' },
    { href: '#fees', en: 'Fees', bn: 'বেতন ও ফি' },
    { href: '#activities', en: 'Events & Blog', bn: 'ইভেন্ট ও ব্লগ' },
    { href: '#gallery', en: 'Gallery', bn: 'গ্যালারি' },
    { href: '#contact', en: 'Contact', bn: 'যোগাযোগ' },
] as const;

const HERO_SLIDES = [
    {
        src: '/images/hero-campus.jpg',
        tag_en: 'Our Green Campus & Shaheed Minar',
        tag_bn: 'সবুজ ক্যাম্পাস ও শহীদ মিনার প্রাঙ্গণ',
    },
    {
        src: '/images/hero-classroom.jpg',
        tag_en: 'Modern Science & ICT Learning',
        tag_bn: 'আধুনিক বিজ্ঞান ও আইসিটি শিক্ষা',
    },
    {
        src: '/images/hero-campus-life.jpg',
        tag_en: 'Annual Cultural & Sports Celebrations',
        tag_bn: 'বার্ষিক ক্রীড়া ও সাংস্কৃতিক উৎসব',
    },
] as const;

function SectionRule() {
    return (
        <span aria-hidden="true" className="inline-flex items-center gap-2">
            <span className="h-px w-8 bg-[var(--lp-accent)]" />
            <span className="h-2 w-2 rotate-45 bg-[var(--lp-crimson)]" />
            <span className="h-px w-3 bg-[var(--lp-gold)]" />
        </span>
    );
}

export default function Landing({
    stats,
    notices = [],
    teachers = [],
    academics = [],
    feeStructures = [],
    activities = [],
    news = [],
    achievements = [],
    gallery = [],
    events = [],
}: LandingProps) {
    const page = usePage();
    const shared = page.props as Record<string, unknown>;
    const { t, bi, formatNumber, locale, setLocale } = useI18n();
    const { theme, toggle } = useTheme();

    const school = (shared.school as SharedSchool) ?? {};
    const schoolName =
        bi(school.name_en, school.name_bn) ||
        bi(school.brand_name_en, school.brand_name_bn) ||
        'Modern Model High School';
    const headmasterName =
        bi(school.headmaster_name_en, school.headmaster_name_bn) ||
        bi('Headmaster', 'প্রধান শিক্ষক');
    const chairmanName =
        bi(school.chairman_name_en, school.chairman_name_bn) ||
        bi('Chairman', 'সভাপতি');
    const governingBody = school.governing_body ?? [];

    const [menuOpen, setMenuOpen] = useState(false);
    const [activePost, setActivePost] = useState<PublicPost | null>(null);
    const [feeClassFilter, setFeeClassFilter] = useState<string>('all');
    const [slideIndex, setSlideIndex] = useState(0);
    const [sliderPaused, setSliderPaused] = useState(false);
    const [communityTab, setCommunityTab] = useState<'events' | 'activities' | 'blog'>('events');

    useEffect(() => {
        if (sliderPaused) return;
        const timer = window.setInterval(() => {
            setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
        }, 5500);
        return () => window.clearInterval(timer);
    }, [sliderPaused]);

    const groupedAcademics = useMemo(() => {
        const map = new Map<
            string,
            { class_level: string; versions: Set<string>; sections: string[]; streams: Set<string> }
        >();
        for (const row of academics) {
            const existing = map.get(row.class_level) ?? {
                class_level: row.class_level,
                versions: new Set<string>(),
                sections: [],
                streams: new Set<string>(),
            };
            if (row.version) existing.versions.add(row.version);
            if (row.section_name) existing.sections.push(row.section_name);
            if (row.group_stream) existing.streams.add(row.group_stream);
            map.set(row.class_level, existing);
        }
        return Array.from(map.values());
    }, [academics]);

    const feeClasses = useMemo(() => {
        const set = new Set<string>();
        feeStructures.forEach((f) => set.add(f.class_label));
        return Array.from(set);
    }, [feeStructures]);

    const visibleFees = useMemo(() => {
        if (feeClassFilter === 'all') return feeStructures;
        return feeStructures.filter((f) => f.class_label === feeClassFilter);
    }, [feeStructures, feeClassFilter]);

    const galleryItems = useMemo(() => {
        if (gallery.length > 0) return gallery;
        const postImages = [...events, ...activities, ...achievements, ...news].filter(
            (p) => Boolean(p.cover_image_url),
        );
        if (postImages.length > 0) return postImages;
        return HERO_SLIDES.map((s, idx) => ({
            id: -(idx + 1),
            type: 'gallery',
            title_en: s.tag_en,
            title_bn: s.tag_bn,
            slug: `campus-${idx}`,
            body: `<p>${s.tag_en}</p>`,
            cover_image_url: s.src,
            published_at: null,
        }));
    }, [gallery, events, activities, achievements, news]);

    const currentYear = new Date().getFullYear();

    const activeCommunityPosts =
        communityTab === 'events' ? events : communityTab === 'activities' ? activities : news;

    return (
        <div className="min-h-screen bg-[var(--lp-paper)] text-[var(--lp-ink)] selection:bg-[var(--lp-accent)] selection:text-white">
            <Head title={schoolName}>
                <meta
                    name="description"
                    content={school.hero_tagline || school.about_en || schoolName}
                />
            </Head>

            {/* Top Heritage Accent Strip */}
            <div aria-hidden="true" className="flex h-1 w-full">
                <span className="flex-1 bg-[var(--lp-accent)]" />
                <span className="w-24 bg-[var(--lp-crimson)]" />
                <span className="w-12 bg-[var(--lp-gold)]" />
            </div>

            {/* Top Navigation Header */}
            <header className="sticky top-0 z-40 border-b border-[var(--lp-line)] bg-[var(--lp-paper)]/92 backdrop-blur-xl">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:h-20 lg:px-10">
                    <Link href="/" className="flex min-w-0 items-center gap-3">
                        <AppLogo
                            src={school.logo_url}
                            name={schoolName}
                            size="md"
                            className="shrink-0"
                        />
                        <span className="min-w-0">
                            <span className="block truncate font-serif text-lg leading-tight tracking-tight sm:text-xl">
                                {schoolName}
                            </span>
                            {(school.eiin_number || school.established_year) && (
                                <span className="hidden text-[11px] font-medium tracking-wide text-[var(--lp-faint)] sm:block">
                                    {school.eiin_number ? `EIIN ${school.eiin_number}` : ''}
                                    {school.eiin_number && school.established_year ? ' · ' : ''}
                                    {school.established_year
                                        ? `${bi('Est.', 'স্থাপিত')} ${formatNumber(school.established_year)}`
                                        : ''}
                                </span>
                            )}
                        </span>
                    </Link>

                    <nav
                        aria-label="Primary"
                        className="hidden items-center gap-4 xl:flex"
                    >
                        {NAV_LINKS.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="group relative py-2 text-[12.5px] font-medium tracking-wide text-[var(--lp-muted)] transition hover:text-[var(--lp-ink)]"
                            >
                                {bi(link.en, link.bn)}
                                <span className="absolute inset-x-0 bottom-0 h-0.5 w-full origin-left scale-x-0 bg-[var(--lp-accent)] transition-transform duration-300 group-hover:scale-x-100" />
                            </a>
                        ))}
                    </nav>

                    <div className="flex shrink-0 items-center gap-2">
                        <div
                            className="inline-flex items-center rounded-full border border-[var(--lp-line)] p-0.5 text-[11px] font-semibold"
                            role="group"
                            aria-label={t('site.language')}
                        >
                            {(['en', 'bn'] as const).map((code) => (
                                <button
                                    key={code}
                                    type="button"
                                    onClick={() => setLocale(code)}
                                    aria-pressed={locale === code}
                                    className={`rounded-full px-2.5 py-1 transition ${
                                        locale === code
                                            ? 'bg-[var(--lp-accent)] text-white'
                                            : 'text-[var(--lp-muted)] hover:text-[var(--lp-ink)]'
                                    }`}
                                >
                                    {code === 'en' ? 'EN' : 'বাং'}
                                </button>
                            ))}
                        </div>

                        <button
                            type="button"
                            onClick={toggle}
                            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--lp-line)] text-[var(--lp-muted)] transition hover:border-[var(--lp-accent)] hover:text-[var(--lp-accent)]"
                        >
                            <AppIcon name={theme === 'dark' ? 'sun' : 'moon'} className="h-4 w-4" />
                        </button>

                        <Link
                            href="/login"
                            className="ml-1 hidden h-10 items-center gap-1.5 rounded-full bg-[var(--lp-accent)] px-4 text-[13px] font-semibold text-white transition hover:bg-[var(--lp-accent-soft)] sm:inline-flex"
                        >
                            <span>{t('nav.login')}</span>
                            <AppIcon name="arrow-right" className="h-3.5 w-3.5" />
                        </Link>

                        <button
                            type="button"
                            onClick={() => setMenuOpen(!menuOpen)}
                            aria-label="Toggle navigation menu"
                            aria-expanded={menuOpen}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--lp-line)] text-[var(--lp-ink)] transition hover:border-[var(--lp-accent)] xl:hidden"
                        >
                            <AppIcon name={menuOpen ? 'close' : 'menu'} className="h-4 w-4" />
                        </button>
                    </div>
                </div>

                {menuOpen && (
                    <div className="border-t border-[var(--lp-line)] bg-[var(--lp-paper)] px-5 py-4 xl:hidden">
                        <nav className="flex flex-col gap-1">
                            {NAV_LINKS.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMenuOpen(false)}
                                    className="rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--lp-muted)] transition hover:bg-[var(--lp-accent-tint)] hover:text-[var(--lp-ink)]"
                                >
                                    {bi(link.en, link.bn)}
                                </a>
                            ))}
                            <Link
                                href="/login"
                                className="mt-2 inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-[var(--lp-accent)] px-4 text-sm font-semibold text-white"
                            >
                                <span>{t('nav.login')}</span>
                                <AppIcon name="arrow-right" className="h-4 w-4" />
                            </Link>
                        </nav>
                    </div>
                )}
            </header>

            {/* Hero Section with Campus Image Slider */}
            <section
                className="relative overflow-hidden bg-[#0d1b15] text-white"
                onMouseEnter={() => setSliderPaused(true)}
                onMouseLeave={() => setSliderPaused(false)}
            >
                <div className="relative min-h-[520px] sm:min-h-[560px] lg:min-h-[600px]">
                    {HERO_SLIDES.map((slide, idx) => (
                        <div
                            key={slide.src}
                            aria-hidden={idx !== slideIndex}
                            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                                idx === slideIndex ? 'opacity-100' : 'pointer-events-none opacity-0'
                            }`}
                        >
                            <img
                                src={slide.src}
                                alt={bi(slide.tag_en, slide.tag_bn)}
                                className="h-full w-full object-cover object-center"
                            />
                            <div className="absolute inset-0 bg-[#0b1913]/68" />
                        </div>
                    ))}

                    <div className="relative z-10 mx-auto flex min-h-[520px] max-w-7xl flex-col justify-between px-5 py-12 sm:min-h-[560px] sm:px-8 sm:py-16 lg:min-h-[600px] lg:px-10 lg:py-20">
                        <div className="grid items-end gap-10 lg:grid-cols-12">
                            <div className="lg:col-span-8">
                                <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium">
                                    <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#006a4e]/85 px-3.5 py-1 text-white">
                                        <span className="h-2 w-2 rounded-full bg-[#c8102e] ring-2 ring-white/40" />
                                        <span>{bi(HERO_SLIDES[slideIndex].tag_en, HERO_SLIDES[slideIndex].tag_bn)}</span>
                                    </span>
                                    {school.board_affiliation && (
                                        <span className="rounded-full border border-white/25 bg-black/35 px-3 py-1 text-white/90">
                                            {school.board_affiliation}
                                        </span>
                                    )}
                                    {school.mpo_status && (
                                        <span className="rounded-full border border-amber-300/40 bg-amber-400/15 px-3 py-1 text-amber-200">
                                            {bi('MPO Approved', 'এমপিওভুক্ত')}
                                        </span>
                                    )}
                                </div>

                                <h1 className="landing-display mt-5 font-serif text-4xl font-normal text-white sm:text-5xl lg:text-6xl">
                                    {schoolName}
                                </h1>

                                <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
                                    {school.hero_tagline ||
                                        bi(school.about_en, school.about_bn) ||
                                        bi(
                                            'Nurturing knowledge, discipline, and patriotism — empowering Bangladeshi students for tomorrow.',
                                            'জ্ঞান, শৃঙ্খলা ও দেশপ্রেমের আলোয় আলোকিত প্রজন্ম গড়ে তোলার প্রত্যয়ে একটি আধুনিক বিদ্যাপীঠ।'
                                        )}
                                </p>

                                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                                    <a
                                        href="#admissions"
                                        className="inline-flex h-12 items-center gap-2 rounded-full bg-[#006a4e] px-6 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#0f8a68]"
                                    >
                                        <span>{bi('Admission Information', 'ভর্তি তথ্য জানুন')}</span>
                                        <AppIcon name="arrow-right" className="h-4 w-4" />
                                    </a>
                                    <Link
                                        href="/login"
                                        className="inline-flex h-12 items-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
                                    >
                                        <span>{t('auth.portal_login')}</span>
                                    </Link>
                                </div>
                            </div>

                            <div className="flex items-center justify-between gap-4 lg:col-span-4 lg:justify-end">
                                <div className="flex items-center gap-2">
                                    {HERO_SLIDES.map((s, idx) => (
                                        <button
                                            key={s.src}
                                            type="button"
                                            onClick={() => setSlideIndex(idx)}
                                            aria-label={`Slide ${idx + 1}`}
                                            className={`h-2 rounded-full transition-all ${
                                                idx === slideIndex
                                                    ? 'w-8 bg-amber-400'
                                                    : 'w-2 bg-white/40 hover:bg-white/70'
                                            }`}
                                        />
                                    ))}
                                </div>
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                                        }
                                        aria-label="Previous slide"
                                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/30 text-white transition hover:bg-white/20"
                                    >
                                        <AppIcon name="chevron-left" className="h-4 w-4" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
                                        aria-label="Next slide"
                                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/30 text-white transition hover:bg-white/20"
                                    >
                                        <AppIcon name="chevron-right" className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Live Campus Stats Strip */}
                        <div className="mt-10 grid grid-cols-2 divide-x divide-white/15 border border-white/15 bg-[#0d1b15]/80 backdrop-blur-md sm:grid-cols-4">
                            <div className="px-4 py-3.5 sm:px-5">
                                <p className="font-serif text-2xl text-white tabular-nums sm:text-3xl">
                                    {formatNumber(stats.students)}
                                </p>
                                <p className="text-[11px] font-medium text-white/70">
                                    {bi('Active Students', 'নিয়মিত শিক্ষার্থী')}
                                </p>
                            </div>
                            <div className="px-4 py-3.5 sm:px-5">
                                <p className="font-serif text-2xl text-white tabular-nums sm:text-3xl">
                                    {formatNumber(stats.teachers ?? teachers.length)}
                                </p>
                                <p className="text-[11px] font-medium text-white/70">
                                    {bi('Faculty Members', 'অভিজ্ঞ শিক্ষকমণ্ডলী')}
                                </p>
                            </div>
                            <div className="border-t border-white/15 px-4 py-3.5 sm:border-t-0 sm:px-5">
                                <p className="font-serif text-2xl text-white tabular-nums sm:text-3xl">
                                    {formatNumber(stats.classes ?? academics.length)}
                                </p>
                                <p className="text-[11px] font-medium text-white/70">
                                    {bi('Classes & Sections', 'শ্রেণি ও শাখা')}
                                </p>
                            </div>
                            <div className="border-t border-white/15 px-4 py-3.5 sm:border-t-0 sm:px-5">
                                <p className="font-serif text-2xl text-amber-300 tabular-nums sm:text-3xl">
                                    {school.eiin_number || formatNumber(stats.subjects ?? 0)}
                                </p>
                                <p className="text-[11px] font-medium text-white/70">
                                    {school.eiin_number
                                        ? bi('EIIN Code', 'ইআইআইএন কোড')
                                        : bi('Academic Subjects', 'পাঠ্য বিষয়সমূহ')}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Dynamic Notice Marquee Bar (Bottom of Hero) */}
            <div
                aria-label={bi('Latest Notices', 'সর্বশেষ নোটিশ')}
                className="lp-marquee-group border-y border-[var(--lp-line)] bg-[var(--lp-night)] text-[var(--lp-night-ink)]"
            >
                <div className="mx-auto flex max-w-7xl items-center">
                    <div className="z-10 flex shrink-0 items-center gap-2 border-r border-white/15 bg-[#c8102e] px-4 py-3 text-xs font-semibold tracking-wide text-white sm:px-6">
                        <AppIcon name="megaphone" className="h-4 w-4" />
                        <span>{bi('Notice Board', 'নোটিশ বোর্ড')}</span>
                    </div>

                    <div className="relative flex-1 overflow-hidden py-3">
                        {notices.length > 0 ? (
                            <div className="lp-marquee-track">
                                {[0, 1].map((dupIdx) => (
                                    <div
                                        key={dupIdx}
                                        aria-hidden={dupIdx === 1}
                                        className="flex shrink-0 items-center"
                                    >
                                        {notices.map((notice) => (
                                            <button
                                                key={`${dupIdx}-${notice.id}`}
                                                type="button"
                                                onClick={() => setActivePost(notice)}
                                                className="inline-flex items-center gap-3 px-6 text-xs text-white/90 transition hover:text-amber-300"
                                            >
                                                {notice.published_at && (
                                                    <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[11px] text-white/80 tabular-nums">
                                                        {notice.published_at}
                                                    </span>
                                                )}
                                                <span className="font-medium underline-offset-4 hover:underline">
                                                    {bi(notice.title_en, notice.title_bn)}
                                                </span>
                                                <span aria-hidden="true" className="text-amber-400/60">
                                                    ◆
                                                </span>
                                            </button>
                                        ))}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="px-6 text-xs text-white/75">
                                {bi(
                                    `Welcome to ${schoolName}. Official notices published by the administration will appear here.`,
                                    `${schoolName}-এ স্বাগতম। প্রশাসনের প্রকাশিত সকল অফিসিয়াল নোটিশ এখানে প্রদর্শিত হবে।`
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* School Vision, Mission & Values */}
            <section
                id="vision"
                className="scroll-mt-24 border-b border-[var(--lp-line)] bg-[var(--lp-paper-soft)] py-16 lg:py-20"
            >
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                        <div>
                            <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-[var(--lp-faint)] uppercase">
                                <SectionRule />
                                <span>{bi('Vision & Mission', 'আমাদের রূপকল্প ও লক্ষ্য')}</span>
                            </div>
                            <h2 className="landing-display mt-3 font-serif text-3xl text-[var(--lp-ink)] sm:text-4xl">
                                {bi('School Vision & Guiding Principles', 'বিদ্যালয়ের রূপকল্প ও মূল আদর্শ')}
                            </h2>
                        </div>
                        <p className="max-w-md text-sm text-[var(--lp-muted)]">
                            {bi(
                                'Rooted in Bangladeshi heritage and national curriculum excellence, preparing confident, ethical learners.',
                                'বাঙালি সংস্কৃতি ও জাতীয় শিক্ষাক্রমের আলোকে নৈতিক, বিজ্ঞানমনস্ক ও আত্মবিশ্বাসী নাগরিক গড়ে তোলা।'
                            )}
                        </p>
                    </div>

                    <div className="mt-10 grid gap-6 lg:grid-cols-3">
                        <div className="border-t-2 border-[var(--lp-accent)] border-x border-b border-x-[var(--lp-line)] border-b-[var(--lp-line)] bg-[var(--lp-paper)] p-6 sm:p-7">
                            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--lp-accent-tint)] text-[var(--lp-accent)]">
                                <AppIcon name="sparkles" className="h-4 w-4" />
                            </span>
                            <h3 className="mt-4 font-serif text-2xl text-[var(--lp-ink)]">
                                {bi('Our Vision', 'আমাদের রূপকল্প (Vision)')}
                            </h3>
                            <p className="mt-2.5 text-sm leading-relaxed text-[var(--lp-muted)]">
                                {bi(school.vision_en, school.vision_bn) ||
                                    bi(
                                        'To be a leading centre of joyful, inclusive learning where every student discovers their intellectual potential, moral strength, and love for the nation.',
                                        'একটি আনন্দময় ও অন্তর্ভুক্তিমূলক শিক্ষাপ্রতিষ্ঠান হিসেবে প্রতিটি শিক্ষার্থীর মেধা, নৈতিকতা ও দেশপ্রেমের পূর্ণ বিকাশ ঘটানো।'
                                    )}
                            </p>
                        </div>

                        <div className="border-t-2 border-[var(--lp-crimson)] border-x border-b border-x-[var(--lp-line)] border-b-[var(--lp-line)] bg-[var(--lp-paper)] p-6 sm:p-7">
                            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--lp-accent-tint)] text-[var(--lp-crimson)]">
                                <AppIcon name="graduation-cap" className="h-4 w-4" />
                            </span>
                            <h3 className="mt-4 font-serif text-2xl text-[var(--lp-ink)]">
                                {bi('Our Mission', 'আমাদের অভিলক্ষ্য (Mission)')}
                            </h3>
                            <p className="mt-2.5 text-sm leading-relaxed text-[var(--lp-muted)]">
                                {bi(school.mission_en, school.mission_bn) ||
                                    bi(
                                        'Deliver structured classroom instruction, hands-on science and ICT education, transparent evaluation, and close partnership with guardians.',
                                        'মানসম্মত শ্রেণি পাঠদান, ব্যবহারিক বিজ্ঞান ও আইসিটি শিক্ষা, স্বচ্ছ মূল্যায়ন এবং অভিভাবকদের সাথে নিবিড় সমন্বয় নিশ্চিত করা।'
                                    )}
                            </p>
                        </div>

                        <div className="border-t-2 border-[var(--lp-gold)] border-x border-b border-x-[var(--lp-line)] border-b-[var(--lp-line)] bg-[var(--lp-paper)] p-6 sm:p-7">
                            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--lp-accent-tint)] text-[var(--lp-gold)]">
                                <AppIcon name="award" className="h-4 w-4" />
                            </span>
                            <h3 className="mt-4 font-serif text-2xl text-[var(--lp-ink)]">
                                {bi('Core Values', 'মূল্যবোধ (Values)')}
                            </h3>
                            <p className="mt-2.5 text-sm leading-relaxed text-[var(--lp-muted)]">
                                {bi(
                                    'Discipline, honesty, mutual respect, scientific curiosity, and active participation in cultural and community service.',
                                    'শৃঙ্খলা, সততা, পারস্পরিক শ্রদ্ধা, বিজ্ঞানমনস্কতা এবং সাংস্কৃতিক ও সামাজিক কর্মকাণ্ডে সক্রিয় অংশগ্রহণ।'
                                )}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Leadership Messages (Chairman & Headmaster) + About Institution */}
            <section id="about" className="scroll-mt-24 py-20 lg:py-24">
                <div className="mx-auto max-w-7xl space-y-12 px-5 sm:px-8 lg:px-10">
                    {/* Chairman & Headmaster Side-by-Side */}
                    <div className="grid gap-8 lg:grid-cols-2">
                        {/* Chairman's Message */}
                        <div className="border border-[var(--lp-line)] bg-[var(--lp-paper-soft)] p-7 sm:p-9">
                            <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-[var(--lp-faint)] uppercase">
                                <SectionRule />
                                <span>{bi("Chairman's Message", 'সভাপতির বাণী')}</span>
                            </div>

                            <div className="mt-6 flex items-center gap-4">
                                {school.chairman_photo_url ? (
                                    <img
                                        src={school.chairman_photo_url}
                                        alt={chairmanName}
                                        className="h-16 w-16 rounded-full border border-[var(--lp-line)] object-cover"
                                    />
                                ) : (
                                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[var(--lp-line)] bg-[var(--lp-accent-tint)] font-serif text-2xl text-[var(--lp-crimson)]">
                                        {chairmanName.charAt(0).toUpperCase()}
                                    </div>
                                )}
                                <div>
                                    <h3 className="font-serif text-xl text-[var(--lp-ink)]">
                                        {chairmanName}
                                    </h3>
                                    <p className="text-xs font-medium text-[var(--lp-muted)]">
                                        {bi('Chairman, Governing Body', 'সভাপতি, পরিচালনা পর্ষদ')}
                                    </p>
                                </div>
                            </div>

                            <blockquote className="mt-6 border-l-2 border-[var(--lp-crimson)] pl-5 text-sm leading-relaxed text-[var(--lp-muted)] sm:text-base">
                                {school.chairman_speech ||
                                    bi(
                                        'Education is the cornerstone of national progress. Together with our dedicated faculty and parents, we are committed to upholding academic standards and modern governance.',
                                        'শিক্ষাই জাতির মেরুদণ্ড। আমাদের নিবেদিতপ্রাণ শিক্ষক ও অভিভাবকদের সম্মিলিত প্রচেষ্টায় বিদ্যালয়ের শিক্ষার মান ও সুশাসন অব্যাহত রাখতে আমরা অঙ্গীকারবদ্ধ।'
                                    )}
                            </blockquote>
                        </div>

                        {/* Headmaster's Message */}
                        <div className="border border-[var(--lp-line)] bg-[var(--lp-paper-soft)] p-7 sm:p-9">
                            <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-[var(--lp-faint)] uppercase">
                                <SectionRule />
                                <span>{bi("Headmaster's Message", 'প্রধান শিক্ষকের বাণী')}</span>
                            </div>

                            <div className="mt-6 flex items-center gap-4">
                                {school.headmaster_photo_url ? (
                                    <img
                                        src={school.headmaster_photo_url}
                                        alt={headmasterName}
                                        className="h-16 w-16 rounded-full border border-[var(--lp-line)] object-cover"
                                    />
                                ) : (
                                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[var(--lp-line)] bg-[var(--lp-accent-tint)] font-serif text-2xl text-[var(--lp-accent)]">
                                        {headmasterName.charAt(0).toUpperCase()}
                                    </div>
                                )}
                                <div>
                                    <h3 className="font-serif text-xl text-[var(--lp-ink)]">
                                        {headmasterName}
                                    </h3>
                                    <p className="text-xs font-medium text-[var(--lp-muted)]">
                                        {bi('Headmaster / Principal', 'প্রধান শিক্ষক / অধ্যক্ষ')}, {schoolName}
                                    </p>
                                </div>
                            </div>

                            <blockquote className="mt-6 border-l-2 border-[var(--lp-accent)] pl-5 text-sm leading-relaxed text-[var(--lp-muted)] sm:text-base">
                                {school.headmaster_speech ||
                                    bi(
                                        'Our goal is to nurture curious minds and compassionate citizens through disciplined learning, modern facilities, and dedicated mentorship.',
                                        'আমাদের লক্ষ্য হলো সুশৃঙ্খল পাঠদান, আধুনিক সুযোগ-সুবিধা ও নিবেদিতপ্রাণ শিক্ষকদের তত্ত্বাবধানে প্রতিটি শিক্ষার্থীকে যোগ্য ও মানবিক নাগরিক হিসেবে গড়ে তোলা।'
                                    )}
                            </blockquote>
                        </div>
                    </div>

                    {/* About Institution + Governing Body */}
                    <div className="grid gap-10 border-t border-[var(--lp-line)] pt-12 lg:grid-cols-12">
                        <div className="lg:col-span-5">
                            <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-[var(--lp-faint)] uppercase">
                                <SectionRule />
                                <span>{bi('About Our Institution', 'প্রতিষ্ঠান পরিচিতি')}</span>
                            </div>
                            <h2 className="landing-display mt-4 font-serif text-3xl text-[var(--lp-ink)]">
                                {bi(
                                    'Building strong foundations for lifelong learning',
                                    'আজীবন শিক্ষার দৃঢ় ভিত্তি গড়ে তোলার প্রয়াস'
                                )}
                            </h2>
                            <p className="mt-4 text-sm leading-relaxed text-[var(--lp-muted)]">
                                {bi(school.about_en, school.about_bn) ||
                                    bi(
                                        `${schoolName} provides structured primary and secondary education following national curriculum standards with digital attendance, transparent examinations, and active parent communication.`,
                                        `${schoolName} জাতীয় শিক্ষাক্রম অনুসরণ করে ডিজিটাল উপস্থিতি, স্বচ্ছ পরীক্ষা পদ্ধতি এবং অভিভাবকদের সাথে নিয়মিত যোগাযোগের মাধ্যমে মানসম্মত শিক্ষা প্রদান করে।`
                                    )}
                            </p>

                            <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-[var(--lp-line)] pt-5 text-sm">
                                <div>
                                    <dt className="text-xs text-[var(--lp-faint)]">{bi('EIIN', 'ইআইআইএন')}</dt>
                                    <dd className="mt-1 font-mono font-semibold tabular-nums">
                                        {school.eiin_number || '—'}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-xs text-[var(--lp-faint)]">{bi('Board', 'বোর্ড')}</dt>
                                    <dd className="mt-1 font-semibold">{school.board_affiliation || '—'}</dd>
                                </div>
                                <div>
                                    <dt className="text-xs text-[var(--lp-faint)]">{bi('Est.', 'স্থাপিত')}</dt>
                                    <dd className="mt-1 font-mono font-semibold tabular-nums">
                                        {school.established_year ? formatNumber(school.established_year) : '—'}
                                    </dd>
                                </div>
                            </dl>
                        </div>

                        {/* Dynamic Governing Body */}
                        <div className="lg:col-span-7">
                            <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-[var(--lp-faint)] uppercase">
                                <SectionRule />
                                <span>{bi('Governing Body', 'পরিচালনা পর্ষদ')}</span>
                            </div>
                            <h3 className="mt-3 font-serif text-2xl text-[var(--lp-ink)]">
                                {bi('School Managing Committee', 'বিদ্যালয় পরিচালনা কমিটি')}
                            </h3>

                            {governingBody.length > 0 ? (
                                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                                    {governingBody.map((member, idx) => (
                                        <div
                                            key={`${member.name_en}-${idx}`}
                                            className="flex items-start gap-3 border border-[var(--lp-line)] bg-[var(--lp-paper-soft)] p-4"
                                        >
                                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--lp-accent-tint)] font-serif text-base text-[var(--lp-accent)]">
                                                {bi(member.name_en, member.name_bn).charAt(0).toUpperCase()}
                                            </span>
                                            <div className="min-w-0">
                                                <p className="truncate font-serif text-base text-[var(--lp-ink)]">
                                                    {bi(member.name_en, member.name_bn)}
                                                </p>
                                                <p className="text-xs font-medium text-[var(--lp-accent)]">
                                                    {member.designation}
                                                </p>
                                                {member.qualification && (
                                                    <p className="mt-0.5 text-[11px] text-[var(--lp-muted)]">
                                                        {member.qualification}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="mt-4 border border-dashed border-[var(--lp-line)] bg-[var(--lp-paper-soft)] p-5 text-xs text-[var(--lp-muted)]">
                                    {bi(
                                        'Governing Body members added from Admin Settings will appear here dynamically.',
                                        'অ্যাডমিন সেটিংস থেকে পরিচালনা পর্ষদের সদস্যদের তথ্য যোগ করা হলে এখানে প্রদর্শিত হবে।'
                                    )}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Academics & Facilities */}
            <section
                id="academics"
                className="scroll-mt-24 border-y border-[var(--lp-line)] bg-[var(--lp-paper-soft)] py-20 lg:py-24"
            >
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                    <div>
                        <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-[var(--lp-faint)] uppercase">
                            <SectionRule />
                            <span>{bi('Academics & Facilities', 'একাডেমিক ও সুযোগ-সুবিধা')}</span>
                        </div>
                        <h2 className="landing-display mt-3 font-serif text-3xl text-[var(--lp-ink)] sm:text-4xl">
                            {bi('Classes, Curriculum & Campus', 'শ্রেণি, পাঠ্যক্রম ও ক্যাম্পাস')}
                        </h2>
                    </div>

                    {groupedAcademics.length > 0 && (
                        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {groupedAcademics.map((cls) => (
                                <div
                                    key={cls.class_level}
                                    className="border border-[var(--lp-line)] bg-[var(--lp-paper)] p-5 transition hover:border-[var(--lp-accent)]"
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <h3 className="font-serif text-xl text-[var(--lp-ink)]">
                                            {cls.class_level}
                                        </h3>
                                        <span className="rounded-full bg-[var(--lp-accent-tint)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--lp-accent)]">
                                            {Array.from(cls.versions).join(' / ') || 'Bangla'}
                                        </span>
                                    </div>
                                    <p className="mt-3 text-xs text-[var(--lp-muted)]">
                                        {bi('Sections:', 'শাখাসমূহ:')}{' '}
                                        <span className="font-semibold text-[var(--lp-ink)]">
                                            {cls.sections.join(', ') || 'A'}
                                        </span>
                                    </p>
                                    {cls.streams.size > 0 && (
                                        <p className="mt-1 text-xs text-[var(--lp-muted)]">
                                            {bi('Streams:', 'বিভাগ:')}{' '}
                                            <span className="font-medium text-[var(--lp-ink)]">
                                                {Array.from(cls.streams).join(', ')}
                                            </span>
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="mt-8 grid gap-6 md:grid-cols-2">
                        <div className="border border-[var(--lp-line)] bg-[var(--lp-paper)] p-6">
                            <div className="flex items-center gap-2.5 text-sm font-semibold text-[var(--lp-ink)]">
                                <AppIcon name="sparkles" className="h-4 w-4 text-[var(--lp-accent)]" />
                                <h3>{bi('Science & Computer Labs', 'বিজ্ঞান ও কম্পিউটার ল্যাব')}</h3>
                            </div>
                            <p className="mt-3 text-sm leading-relaxed text-[var(--lp-muted)]">
                                {school.lab_facilities ||
                                    bi(
                                        'Equipped Physics, Chemistry, Biology, and ICT laboratories supporting hands-on practical learning.',
                                        'ব্যবহারিক শিক্ষার জন্য সমৃদ্ধ পদার্থবিজ্ঞান, রসায়ন, জীববিজ্ঞান এবং আধুনিক আইসিটি ল্যাবরেটরি।'
                                    )}
                            </p>
                        </div>

                        <div className="border border-[var(--lp-line)] bg-[var(--lp-paper)] p-6">
                            <div className="flex items-center gap-2.5 text-sm font-semibold text-[var(--lp-ink)]">
                                <AppIcon name="book-open" className="h-4 w-4 text-[var(--lp-accent)]" />
                                <h3>{bi('Library & Campus Facilities', 'গ্রন্থাগার ও ক্যাম্পাস সুবিধা')}</h3>
                            </div>
                            <p className="mt-3 text-sm leading-relaxed text-[var(--lp-muted)]">
                                {school.school_facilities ||
                                    bi(
                                        'Well-stocked library, multimedia classrooms, safe drinking water, and spacious playground.',
                                        'সমৃদ্ধ গ্রন্থাগার, মাল্টিমিডিয়া শ্রেণিকক্ষ, নিরাপদ পানীয় জল এবং প্রশস্ত খেলার মাঠ।'
                                    )}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Teachers / Faculty Section */}
            <section id="teachers" className="scroll-mt-24 py-20 lg:py-24">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                    <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-[var(--lp-faint)] uppercase">
                        <SectionRule />
                        <span>{bi('Our Faculty', 'আমাদের শিক্ষকমণ্ডলী')}</span>
                    </div>
                    <h2 className="landing-display mt-3 font-serif text-3xl text-[var(--lp-ink)] sm:text-4xl">
                        {bi('Dedicated School Teachers', 'অভিজ্ঞ ও নিবেদিতপ্রাণ শিক্ষকবৃন্দ')}
                    </h2>

                    {teachers.length > 0 ? (
                        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                            {teachers.map((teacher) => {
                                const displayName = bi(teacher.name_en, teacher.name_bn);
                                return (
                                    <article
                                        key={teacher.id}
                                        className="border border-[var(--lp-line)] bg-[var(--lp-paper-soft)] p-5 transition hover:border-[var(--lp-accent)]"
                                    >
                                        <div className="flex items-center gap-3.5">
                                            {teacher.photo_url ? (
                                                <img
                                                    src={teacher.photo_url}
                                                    alt={displayName}
                                                    className="h-14 w-14 shrink-0 rounded-full border border-[var(--lp-line)] object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[var(--lp-line)] bg-[var(--lp-accent-tint)] font-serif text-xl text-[var(--lp-accent)]">
                                                    {displayName.charAt(0).toUpperCase()}
                                                </div>
                                            )}
                                            <div className="min-w-0">
                                                <h3 className="truncate font-serif text-lg text-[var(--lp-ink)]">
                                                    {displayName}
                                                </h3>
                                                <p className="truncate text-xs font-medium text-[var(--lp-accent)]">
                                                    {teacher.designation}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="mt-4 space-y-1 border-t border-[var(--lp-line)] pt-3 text-xs text-[var(--lp-muted)]">
                                            {teacher.subject_specialization && (
                                                <p>
                                                    <span className="text-[var(--lp-faint)]">
                                                        {bi('Subject:', 'বিষয়:')}{' '}
                                                    </span>
                                                    <span className="font-medium text-[var(--lp-ink)]">
                                                        {teacher.subject_specialization}
                                                    </span>
                                                </p>
                                            )}
                                            {teacher.qualification && (
                                                <p>
                                                    <span className="text-[var(--lp-faint)]">
                                                        {bi('Qualification:', 'যোগ্যতা:')}{' '}
                                                    </span>
                                                    <span>{teacher.qualification}</span>
                                                </p>
                                            )}
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    ) : (
                        <p className="mt-6 text-sm text-[var(--lp-muted)]">
                            {bi(
                                'Teacher profiles added from the administration panel will appear here.',
                                'অ্যাডমিন প্যানেল থেকে শিক্ষকদের তথ্য যোগ করা হলে এখানে প্রদর্শিত হবে।'
                            )}
                        </p>
                    )}
                </div>
            </section>

            {/* School Achievements */}
            <section
                id="achievements"
                className="scroll-mt-24 border-y border-[var(--lp-line)] bg-[var(--lp-paper-soft)] py-20 lg:py-24"
            >
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                    <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-[var(--lp-faint)] uppercase">
                        <SectionRule />
                        <span>{bi('Pride & Honors', 'গৌরব ও সম্মাননা')}</span>
                    </div>
                    <h2 className="landing-display mt-3 font-serif text-3xl text-[var(--lp-ink)] sm:text-4xl">
                        {bi('School Achievements', 'বিদ্যালয়ের অর্জন ও সাফল্য')}
                    </h2>

                    {achievements.length > 0 ? (
                        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {achievements.map((item) => (
                                <article
                                    key={item.id}
                                    className="flex flex-col justify-between border border-[var(--lp-line)] bg-[var(--lp-paper)] transition hover:border-[var(--lp-accent)]"
                                >
                                    {item.cover_image_url && (
                                        <img
                                            src={item.cover_image_url}
                                            alt={bi(item.title_en, item.title_bn)}
                                            className="h-44 w-full border-b border-[var(--lp-line)] object-cover"
                                        />
                                    )}
                                    <div className="flex flex-1 flex-col p-6">
                                        <div className="flex items-center justify-between gap-2 text-xs text-[var(--lp-gold)]">
                                            <span className="inline-flex items-center gap-1.5 font-semibold">
                                                <AppIcon name="award" className="h-4 w-4" />
                                                <span>{bi('Achievement', 'অর্জন')}</span>
                                            </span>
                                            {item.published_at && (
                                                <span className="font-mono text-[11px] text-[var(--lp-faint)] tabular-nums">
                                                    {item.published_at}
                                                </span>
                                            )}
                                        </div>
                                        <h3 className="mt-2 font-serif text-xl text-[var(--lp-ink)]">
                                            {bi(item.title_en, item.title_bn)}
                                        </h3>
                                        {item.excerpt && (
                                            <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[var(--lp-muted)]">
                                                {item.excerpt}
                                            </p>
                                        )}
                                        <button
                                            type="button"
                                            onClick={() => setActivePost(item)}
                                            className="mt-4 inline-flex w-fit items-center gap-1 text-xs font-semibold text-[var(--lp-accent)] hover:underline"
                                        >
                                            <span>{bi('Read details', 'বিস্তারিত দেখুন')}</span>
                                            <AppIcon name="arrow-right" className="h-3.5 w-3.5" />
                                        </button>
                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="mt-8 grid gap-5 sm:grid-cols-3">
                            {[
                                {
                                    title: bi('100% Board Pass Rate', 'বোর্ড পরীক্ষায় শতভাগ সাফল্য'),
                                    desc: bi(
                                        'Consistent merit positions and GPA-5 results in SSC & public examinations.',
                                        'এসএসসি ও পাবলিক পরীক্ষায় ধারাবাহিক সাফল্য ও জিপিএ-৫ অর্জন।'
                                    ),
                                },
                                {
                                    title: bi('District Science Fair Champions', 'জেলা বিজ্ঞান মেলায় প্রথম স্থান'),
                                    desc: bi(
                                        'Recognized for student innovation projects in renewable energy and ICT.',
                                        'নবায়নযোগ্য জ্বালানি ও আইসিটি উদ্ভাবনী প্রকল্পে জেলা পর্যায়ে পুরস্কার।'
                                    ),
                                },
                                {
                                    title: bi('Inter-School Sports & Debate', 'আন্তঃস্কুল ক্রীড়া ও বিতর্ক চ্যাম্পিয়ন'),
                                    desc: bi(
                                        'Winners in regional athletics, cricket, and national debate competitions.',
                                        'আঞ্চলিক ক্রীড়া প্রতিযোগিতা ও জাতীয় বিতর্ক আসরে কৃতিত্বপূর্ণ অর্জন।'
                                    ),
                                },
                            ].map((fallback) => (
                                <div
                                    key={fallback.title}
                                    className="border border-[var(--lp-line)] bg-[var(--lp-paper)] p-6"
                                >
                                    <AppIcon name="award" className="h-5 w-5 text-[var(--lp-gold)]" />
                                    <h3 className="mt-3 font-serif text-xl text-[var(--lp-ink)]">
                                        {fallback.title}
                                    </h3>
                                    <p className="mt-2 text-xs leading-relaxed text-[var(--lp-muted)]">
                                        {fallback.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Admissions & Fee Structure */}
            <section id="admissions" className="scroll-mt-24 py-20 lg:py-24">
                <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
                    {/* Admissions Column */}
                    <div className="lg:col-span-5">
                        <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-[var(--lp-faint)] uppercase">
                            <SectionRule />
                            <span>{bi('Admissions', 'ভর্তি তথ্য')}</span>
                        </div>
                        <h2 className="landing-display mt-3 font-serif text-3xl text-[var(--lp-ink)] sm:text-4xl">
                            {bi('Admission Details & Guidelines', 'ভর্তি প্রক্রিয়া ও নির্দেশিকা')}
                        </h2>

                        <div className="mt-6 space-y-5 text-sm leading-relaxed text-[var(--lp-muted)]">
                            <div className="border border-[var(--lp-line)] bg-[var(--lp-paper-soft)] p-5">
                                <h3 className="text-xs font-semibold tracking-wider text-[var(--lp-accent)] uppercase">
                                    {bi('Admission Notice', 'ভর্তি বিজ্ঞপ্তি')}
                                </h3>
                                <p className="mt-2 whitespace-pre-line">
                                    {school.admission_info ||
                                        bi(
                                            'Admissions are open for the upcoming academic session. Visit the school office during working hours to collect the admission form.',
                                            'আসন্ন শিক্ষাবর্ষের জন্য ভর্তি কার্যক্রম চলছে। অফিস চলাকালীন সময়ে বিদ্যালয় অফিস থেকে ভর্তি ফরম সংগ্রহ করা যাবে।'
                                        )}
                                </p>
                            </div>

                            <div className="border border-[var(--lp-line)] bg-[var(--lp-paper-soft)] p-5">
                                <h3 className="text-xs font-semibold tracking-wider text-[var(--lp-accent)] uppercase">
                                    {bi('Required Documents & Guidelines', 'প্রয়োজনীয় কাগজপত্র')}
                                </h3>
                                <p className="mt-2 whitespace-pre-line">
                                    {school.admission_guidelines ||
                                        bi(
                                            'Birth registration certificate copy, 2 passport-size photographs, previous school transfer certificate / report card, and guardian NID copy.',
                                            'জন্ম নিবন্ধন সনদের ফটোকপি, ২ কপি পাসপোর্ট সাইজ ছবি, পূর্ববর্তী বিদ্যালয়ের প্রশংসাপত্র/মার্কশিট এবং অভিভাবকের জাতীয় পরিচয়পত্রের ফটোকপি।'
                                        )}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Fee Structure Column */}
                    <div id="fees" className="scroll-mt-24 lg:col-span-7">
                        <div className="flex flex-wrap items-end justify-between gap-4">
                            <div>
                                <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-[var(--lp-faint)] uppercase">
                                    <SectionRule />
                                    <span>{bi('Fee Structure', 'বেতন ও ফি কাঠামো')}</span>
                                </div>
                                <h2 className="landing-display mt-3 font-serif text-3xl text-[var(--lp-ink)] sm:text-4xl">
                                    {bi('Tuition & Academic Fees', 'মাসিক বেতন ও অন্যান্য ফি')}
                                </h2>
                            </div>

                            {feeClasses.length > 1 && (
                                <select
                                    value={feeClassFilter}
                                    onChange={(e) => setFeeClassFilter(e.target.value)}
                                    aria-label={bi('Filter by class', 'শ্রেণি অনুযায়ী দেখুন')}
                                    className="h-9 rounded-lg border border-[var(--lp-line)] bg-[var(--lp-paper-soft)] px-3 text-xs font-medium text-[var(--lp-ink)] focus:border-[var(--lp-accent)] focus:outline-none"
                                >
                                    <option value="all">{bi('All Classes', 'সকল শ্রেণি')}</option>
                                    {feeClasses.map((cls) => (
                                        <option key={cls} value={cls}>
                                            {cls}
                                        </option>
                                    ))}
                                </select>
                            )}
                        </div>

                        <div className="mt-6 overflow-hidden border border-[var(--lp-line)] bg-[var(--lp-paper-soft)]">
                            {visibleFees.length > 0 ? (
                                <div className="overflow-x-auto">
                                    <table className="min-w-full text-sm">
                                        <thead className="border-b border-[var(--lp-line)] bg-[var(--lp-paper-deep)]/60 text-left text-xs font-semibold text-[var(--lp-faint)] uppercase">
                                            <tr>
                                                <th className="px-4 py-3">{bi('Fee Title', 'ফি-এর বিবরণ')}</th>
                                                <th className="px-4 py-3">{bi('Class', 'শ্রেণি')}</th>
                                                <th className="px-4 py-3">{bi('Type', 'ধরন')}</th>
                                                <th className="px-4 py-3 text-right">{bi('Amount', 'পরিমাণ')}</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-[var(--lp-line)]">
                                            {visibleFees.map((fee) => (
                                                <tr key={fee.id} className="hover:bg-[var(--lp-accent-tint)]">
                                                    <td className="px-4 py-3 font-medium text-[var(--lp-ink)]">
                                                        {bi(fee.name_en, fee.name_bn)}
                                                    </td>
                                                    <td className="px-4 py-3 text-[var(--lp-muted)]">
                                                        {fee.class_label}
                                                    </td>
                                                    <td className="px-4 py-3 text-xs text-[var(--lp-muted)]">
                                                        {fee.fee_type}
                                                    </td>
                                                    <td className="px-4 py-3 text-right font-mono font-semibold text-[var(--lp-ink)] tabular-nums">
                                                        ৳{formatNumber(fee.amount.toLocaleString())}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <div className="p-6 text-sm text-[var(--lp-muted)]">
                                    {bi(
                                        'Fee structures configured in the admin panel will appear here.',
                                        'অ্যাডমিন প্যানেল থেকে ফি কাঠামো নির্ধারণ করা হলে এখানে প্রদর্শিত হবে।'
                                    )}
                                </div>
                            )}
                        </div>

                        {school.fee_notes && (
                            <p className="mt-3 text-xs leading-relaxed text-[var(--lp-muted)]">
                                {school.fee_notes}
                            </p>
                        )}
                    </div>
                </div>
            </section>

            {/* Events, Co-Curricular Activities & School Blog + Notice List */}
            <section
                id="activities"
                className="scroll-mt-24 border-y border-[var(--lp-line)] bg-[var(--lp-paper-soft)] py-20 lg:py-24"
            >
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                    <div className="grid gap-12 lg:grid-cols-12">
                        {/* Tabbed Events / Activities / Blog */}
                        <div className="lg:col-span-7">
                            <div className="flex flex-wrap items-end justify-between gap-4">
                                <div>
                                    <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-[var(--lp-faint)] uppercase">
                                        <SectionRule />
                                        <span>{bi('Campus Life', 'ক্যাম্পাস জীবন')}</span>
                                    </div>
                                    <h2 className="landing-display mt-3 font-serif text-3xl text-[var(--lp-ink)] sm:text-4xl">
                                        {bi('Events, Activities & Blog', 'ইভেন্ট, সহ-পাঠ্যক্রম ও ব্লগ')}
                                    </h2>
                                </div>

                                <div
                                    role="tablist"
                                    className="inline-flex rounded-full border border-[var(--lp-line)] bg-[var(--lp-paper)] p-1 text-xs font-semibold"
                                >
                                    {(
                                        [
                                            { id: 'events', en: 'Events', bn: 'ইভেন্ট' },
                                            { id: 'activities', en: 'Activities', bn: 'কার্যক্রম' },
                                            { id: 'blog', en: 'Blog', bn: 'ব্লগ' },
                                        ] as const
                                    ).map((tab) => (
                                        <button
                                            key={tab.id}
                                            type="button"
                                            role="tab"
                                            aria-selected={communityTab === tab.id}
                                            onClick={() => setCommunityTab(tab.id)}
                                            className={`rounded-full px-3.5 py-1.5 transition ${
                                                communityTab === tab.id
                                                    ? 'bg-[var(--lp-accent)] text-white'
                                                    : 'text-[var(--lp-muted)] hover:text-[var(--lp-ink)]'
                                            }`}
                                        >
                                            {bi(tab.en, tab.bn)}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {activeCommunityPosts.length > 0 ? (
                                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                                    {activeCommunityPosts.map((item) => (
                                        <article
                                            key={item.id}
                                            className="flex flex-col justify-between border border-[var(--lp-line)] bg-[var(--lp-paper)] transition hover:border-[var(--lp-accent)]"
                                        >
                                            {item.cover_image_url && (
                                                <img
                                                    src={item.cover_image_url}
                                                    alt={bi(item.title_en, item.title_bn)}
                                                    className="h-40 w-full border-b border-[var(--lp-line)] object-cover"
                                                />
                                            )}
                                            <div className="flex flex-1 flex-col p-5">
                                                {item.published_at && (
                                                    <span className="font-mono text-[11px] text-[var(--lp-faint)] tabular-nums">
                                                        {item.published_at}
                                                    </span>
                                                )}
                                                <h3 className="mt-1.5 font-serif text-xl text-[var(--lp-ink)]">
                                                    {bi(item.title_en, item.title_bn)}
                                                </h3>
                                                {item.excerpt && (
                                                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[var(--lp-muted)]">
                                                        {item.excerpt}
                                                    </p>
                                                )}
                                                <button
                                                    type="button"
                                                    onClick={() => setActivePost(item)}
                                                    className="mt-4 inline-flex w-fit items-center gap-1 text-xs font-semibold text-[var(--lp-accent)] hover:underline"
                                                >
                                                    <span>{bi('Read details', 'বিস্তারিত পড়ুন')}</span>
                                                    <AppIcon name="arrow-right" className="h-3.5 w-3.5" />
                                                </button>
                                            </div>
                                        </article>
                                    ))}
                                </div>
                            ) : (
                                <div className="mt-8 border border-[var(--lp-line)] bg-[var(--lp-paper)] p-6 text-sm text-[var(--lp-muted)]">
                                    {bi(
                                        `No published ${communityTab} posts yet. Add them from the admin panel under Manage ${communityTab}.`,
                                        'এই বিভাগে এখনো কোনো পোস্ট প্রকাশিত হয়নি। অ্যাডমিন প্যানেল থেকে নতুন পোস্ট যোগ করুন।'
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Latest Notices Panel */}
                        <div className="lg:col-span-5">
                            <div className="border border-[var(--lp-line)] bg-[var(--lp-paper)] p-6 sm:p-7">
                                <div className="flex items-center justify-between border-b border-[var(--lp-line)] pb-4">
                                    <h3 className="font-serif text-2xl text-[var(--lp-ink)]">
                                        {bi('Notice Board', 'নোটিশ বোর্ড')}
                                    </h3>
                                    <AppIcon name="megaphone" className="h-4 w-4 text-[var(--lp-crimson)]" />
                                </div>

                                <div className="divide-y divide-[var(--lp-line)]">
                                    {notices.length > 0 ? (
                                        notices.slice(0, 6).map((post) => (
                                            <button
                                                key={post.id}
                                                type="button"
                                                onClick={() => setActivePost(post)}
                                                className="flex w-full items-start justify-between gap-3 py-3.5 text-left transition hover:text-[var(--lp-accent)]"
                                            >
                                                <div className="min-w-0">
                                                    <span className="block truncate text-sm font-medium">
                                                        {bi(post.title_en, post.title_bn)}
                                                    </span>
                                                    <span className="mt-0.5 block font-mono text-[11px] text-[var(--lp-faint)] tabular-nums">
                                                        {post.published_at || ''}
                                                    </span>
                                                </div>
                                                <AppIcon
                                                    name="chevron-right"
                                                    className="mt-1 h-4 w-4 shrink-0 text-[var(--lp-faint)]"
                                                />
                                            </button>
                                        ))
                                    ) : (
                                        <p className="py-6 text-xs text-[var(--lp-muted)]">
                                            {bi('No published notices yet.', 'এখনো কোনো নোটিশ প্রকাশিত হয়নি।')}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Photo Gallery */}
            <section id="gallery" className="scroll-mt-24 py-20 lg:py-24">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                    <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-[var(--lp-faint)] uppercase">
                        <SectionRule />
                        <span>{bi('Photo Gallery', 'ফটো গ্যালারি')}</span>
                    </div>
                    <h2 className="landing-display mt-3 font-serif text-3xl text-[var(--lp-ink)] sm:text-4xl">
                        {bi('Campus Moments & Gallery', 'ক্যাম্পাসের স্মরণীয় মুহূর্ত')}
                    </h2>

                    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {galleryItems.map((item) => (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => setActivePost(item)}
                                className="group relative overflow-hidden border border-[var(--lp-line)] bg-[var(--lp-paper-soft)] text-left"
                            >
                                <div className="aspect-[4/3] w-full overflow-hidden">
                                    {item.cover_image_url ? (
                                        <img
                                            src={item.cover_image_url}
                                            alt={bi(item.title_en, item.title_bn)}
                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center bg-[var(--lp-paper-deep)] text-[var(--lp-faint)]">
                                            <AppIcon name="sparkles" className="h-8 w-8" />
                                        </div>
                                    )}
                                </div>
                                <div className="border-t border-[var(--lp-line)] p-3.5">
                                    <p className="truncate font-serif text-base text-[var(--lp-ink)]">
                                        {bi(item.title_en, item.title_bn)}
                                    </p>
                                    {item.published_at && (
                                        <p className="mt-0.5 font-mono text-[11px] text-[var(--lp-faint)] tabular-nums">
                                            {item.published_at}
                                        </p>
                                    )}
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact & Footer */}
            <footer
                id="contact"
                className="scroll-mt-24 border-t border-[var(--lp-line)] bg-[var(--lp-night)] py-16 text-[var(--lp-night-ink)]"
            >
                <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
                    <div className="lg:col-span-5">
                        <div className="flex items-center gap-3">
                            <AppLogo src={school.logo_url} name={schoolName} size="md" />
                            <div>
                                <h2 className="font-serif text-xl text-white">{schoolName}</h2>
                                {school.eiin_number && (
                                    <p className="font-mono text-xs text-white/60">
                                        EIIN {school.eiin_number}
                                    </p>
                                )}
                            </div>
                        </div>
                        <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">
                            {school.contact_intro ||
                                school.footer_tagline ||
                                bi(
                                    'Visit the campus office for admissions, academic inquiries, and guardian support.',
                                    'ভর্তি, একাডেমিক তথ্য এবং যেকোনো প্রয়োজনে বিদ্যালয় অফিসে যোগাযোগ করুন।'
                                )}
                        </p>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
                        <div className="space-y-3 text-sm text-white/80">
                            <h3 className="text-xs font-semibold tracking-wider text-white/50 uppercase">
                                {bi('Contact Details', 'যোগাযোগের ঠিকানা')}
                            </h3>
                            {school.address && (
                                <p className="leading-relaxed">{school.address}</p>
                            )}
                            {school.phone && (
                                <p className="flex items-center gap-2 font-mono tabular-nums">
                                    <AppIcon name="phone" className="h-4 w-4 text-emerald-400" />
                                    <span>{school.phone}</span>
                                </p>
                            )}
                            {school.email && (
                                <p className="flex items-center gap-2">
                                    <AppIcon name="mail" className="h-4 w-4 text-emerald-400" />
                                    <span>{school.email}</span>
                                </p>
                            )}
                            {school.office_hours && (
                                <p className="flex items-center gap-2 text-xs text-white/65">
                                    <AppIcon name="clock" className="h-4 w-4 text-emerald-400" />
                                    <span>{school.office_hours}</span>
                                </p>
                            )}
                        </div>

                        <div className="space-y-3 text-sm">
                            <h3 className="text-xs font-semibold tracking-wider text-white/50 uppercase">
                                {bi('Quick Links', 'প্রয়োজনীয় লিংক')}
                            </h3>
                            <div className="grid grid-cols-2 gap-2 text-white/75">
                                {NAV_LINKS.map((link) => (
                                    <a
                                        key={link.href}
                                        href={link.href}
                                        className="hover:text-white"
                                    >
                                        {bi(link.en, link.bn)}
                                    </a>
                                ))}
                                <Link href="/login" className="font-semibold text-emerald-300 hover:underline">
                                    {t('nav.login')}
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mx-auto mt-12 flex max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-white/10 px-5 pt-6 text-xs text-white/50 sm:px-8 lg:px-10">
                    <span>
                        &copy; {currentYear} {schoolName}. {school.footer_tagline || ''}
                    </span>
                    <span>Total School Management System</span>
                </div>
            </footer>

            {/* Post / Gallery / Achievement / Notice Reader Modal */}
            {activePost && (
                <div
                    role="dialog"
                    aria-modal="true"
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
                    onClick={() => setActivePost(null)}
                >
                    <div
                        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto border border-[var(--lp-line)] bg-[var(--lp-paper-soft)] p-6 shadow-2xl sm:p-8"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-start justify-between gap-4 border-b border-[var(--lp-line)] pb-4">
                            <div>
                                <span className="text-[11px] font-semibold tracking-wider text-[var(--lp-accent)] uppercase">
                                    {activePost.type}
                                    {activePost.published_at ? ` · ${activePost.published_at}` : ''}
                                </span>
                                <h3 className="mt-1 font-serif text-2xl text-[var(--lp-ink)]">
                                    {bi(activePost.title_en, activePost.title_bn)}
                                </h3>
                            </div>
                            <button
                                type="button"
                                onClick={() => setActivePost(null)}
                                aria-label="Close"
                                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--lp-line)] text-[var(--lp-muted)] hover:text-[var(--lp-ink)]"
                            >
                                <AppIcon name="close" className="h-4 w-4" />
                            </button>
                        </div>

                        {activePost.cover_image_url && (
                            <img
                                src={activePost.cover_image_url}
                                alt={bi(activePost.title_en, activePost.title_bn)}
                                className="mt-4 max-h-72 w-full border border-[var(--lp-line)] object-cover"
                            />
                        )}

                        <div
                            className="rich-text mt-5 text-sm text-[var(--lp-muted)]"
                            dangerouslySetInnerHTML={{ __html: activePost.body }}
                        />

                        {activePost.has_attachment && activePost.attachment_url && (
                            <div className="mt-6 border-t border-[var(--lp-line)] pt-4">
                                <a
                                    href={activePost.attachment_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-full bg-[var(--lp-ink)] px-4 py-2 text-xs font-semibold text-[var(--lp-paper-soft)]"
                                >
                                    <AppIcon name="download" className="h-3.5 w-3.5" />
                                    <span>{activePost.attachment_name || 'Download Attachment'}</span>
                                </a>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
