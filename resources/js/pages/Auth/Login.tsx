import React, { useEffect, useState } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { useI18n } from '@/composables/useI18n';
import AppIcon from '@/components/AppIcon';
import AppLogo from '@/components/AppLogo';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import ThemeToggle from '@/components/ThemeToggle';

interface PublicSchool {
    name_en?: string | null;
    name_bn?: string | null;
    brand_name_en?: string | null;
    brand_name_bn?: string | null;
    eiin_number?: string | number | null;
    board_affiliation?: string | null;
    established_year?: string | number | null;
    logo_url?: string | null;
    phone?: string | null;
    email?: string | null;
    address?: string | null;
    website?: string | null;
    office_hours?: string | null;
    headmaster_name_en?: string | null;
    headmaster_name_bn?: string | null;
    hero_tagline?: string | null;
    about_en?: string | null;
    about_bn?: string | null;
    contact_intro?: string | null;
    footer_tagline?: string | null;
}

const demoAccounts = [
    {
        roleKey: 'roles.admin',
        phone: '01711000000',
        password: 'password',
        dot: 'bg-rose-500',
    },
    {
        roleKey: 'roles.headmaster',
        phone: '01711000001',
        password: 'password',
        dot: 'bg-violet-500',
    },
    {
        roleKey: 'roles.teacher',
        phone: '01711000002',
        password: 'password',
        dot: 'bg-emerald-500',
    },
    {
        roleKey: 'roles.student',
        phone: '01711000003',
        password: 'password',
        dot: 'bg-sky-500',
    },
    {
        roleKey: 'roles.staff',
        phone: '01711000004',
        password: 'password',
        dot: 'bg-slate-400',
    },
    {
        roleKey: 'roles.governing_body',
        phone: '01711000006',
        password: 'password',
        dot: 'bg-amber-500',
    },
];

const portalDirectory = [
    {
        roleKey: 'auth.directory_students',
        scopeKey: 'auth.directory_students_scope',
    },
    {
        roleKey: 'auth.directory_teachers',
        scopeKey: 'auth.directory_teachers_scope',
    },
    { roleKey: 'auth.directory_admin', scopeKey: 'auth.directory_admin_scope' },
];

export default function Login() {
    const page = usePage();
    const props = page.props as Record<string, unknown>;
    const { t, bi } = useI18n();

    const school = (props.school as PublicSchool) ?? {};
    const schoolName =
        bi(school.name_en, school.name_bn) || 'School Management System';
    const brandName =
        bi(school.brand_name_en, school.brand_name_bn) || schoolName;
    const heroTagline = school.hero_tagline?.trim();
    const contactIntro = school.contact_intro?.trim();
    const footerTagline =
        school.footer_tagline?.trim() || t('landing.footer_tagline');
    const websiteHref = school.website
        ? school.website.startsWith('http')
            ? school.website
            : `https://${school.website}`
        : null;

    const flash = {
        message: (props.flash as { message?: string | null })?.message ?? null,
        error: (props.flash as { error?: string | null })?.error ?? null,
    };

    const demoRequested = (() => {
        const query = page.url.split('?')[1] ?? '';
        return new URLSearchParams(query).get('demo') === '1';
    })();

    const [showPassword, setShowPassword] = useState(false);
    const [showDemoAccounts, setShowDemoAccounts] = useState(demoRequested);

    useEffect(() => {
        setShowDemoAccounts(demoRequested);
    }, [demoRequested]);

    const { data, setData, post, processing, errors } = useForm({
        phone: '',
        password: '',
        remember: false,
    });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        post('/login');
    }

    function fillDemo(phone: string, pass: string) {
        setData((prev) => ({
            ...prev,
            phone,
            password: pass,
        }));
    }

    return (
        <div className="flex min-h-screen w-full flex-col bg-white text-slate-900 transition-colors duration-200 lg:grid lg:grid-cols-12 dark:bg-slate-950 dark:text-slate-100">
            <Head title={`${t('nav.login')} — ${brandName}`} />

            {/* Left Institutional Wing (Desktop) */}
            <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#0d1b15] p-10 text-white lg:col-span-6 lg:flex xl:px-16 xl:py-14 2xl:px-20">
                {/* Embossed Seal Watermark (Solid vector strokes, no grid or gradient) */}
                <svg
                    aria-hidden="true"
                    viewBox="0 0 400 400"
                    fill="none"
                    className="pointer-events-none absolute -right-24 -bottom-24 h-[420px] w-[420px] text-white/[0.055]"
                >
                    <circle
                        cx="200"
                        cy="200"
                        r="190"
                        stroke="currentColor"
                        strokeWidth="1.5"
                    />
                    <circle
                        cx="200"
                        cy="200"
                        r="154"
                        stroke="currentColor"
                        strokeWidth="1"
                        strokeDasharray="4 6"
                    />
                    <circle
                        cx="200"
                        cy="200"
                        r="112"
                        stroke="currentColor"
                        strokeWidth="1.5"
                    />
                    <circle
                        cx="200"
                        cy="200"
                        r="64"
                        stroke="currentColor"
                        strokeWidth="1"
                    />
                    <line
                        x1="200"
                        y1="10"
                        x2="200"
                        y2="390"
                        stroke="currentColor"
                        strokeWidth="1"
                    />
                    <line
                        x1="10"
                        y1="200"
                        x2="390"
                        y2="200"
                        stroke="currentColor"
                        strokeWidth="1"
                    />
                </svg>

                {/* Top Crest & EIIN */}
                <div className="relative z-10 flex items-center justify-between gap-4 border-b border-white/12 pb-6">
                    <div className="flex items-center gap-3.5">
                        <AppLogo
                            src={school.logo_url}
                            name={brandName}
                            size="lg"
                            className="shrink-0 ring-2 ring-emerald-400/40"
                        />
                        <div
                            className="h-7 w-px bg-white/15"
                            aria-hidden="true"
                        />
                        <span className="text-xs font-medium tracking-wide text-emerald-100/80">
                            {t('auth.academic_portal')}
                        </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        {school.board_affiliation && (
                            <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/90">
                                {school.board_affiliation}
                            </span>
                        )}
                        {school.eiin_number && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-200 tabular-nums">
                                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                                EIIN {school.eiin_number}
                            </span>
                        )}
                    </div>
                </div>

                {/* Editorial Display Title & Hairline Ledger */}
                <div className="relative z-10 my-auto py-8">
                    <h2 className="font-serif text-4xl leading-[1.08] font-normal tracking-tight text-white xl:text-[44px]">
                        {schoolName}
                    </h2>
                    {school.established_year && (
                        <p className="mt-2 text-xs font-medium tracking-wider text-amber-300/90 uppercase tabular-nums">
                            Est. {school.established_year}
                        </p>
                    )}
                    <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300/80">
                        {t('auth.sign_in_subtitle', { school: schoolName })}
                    </p>

                    {heroTagline && (
                        <p className="mt-3 max-w-md font-serif text-base leading-snug text-emerald-200/90 italic">
                            {heroTagline}
                        </p>
                    )}

                    {contactIntro && (
                        <p className="mt-4 max-w-md text-xs leading-relaxed text-slate-400/90">
                            {contactIntro}
                        </p>
                    )}

                    <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
                        {portalDirectory.map((entry) => (
                            <div
                                key={entry.roleKey}
                                className="flex items-baseline justify-between gap-4 py-3 text-sm"
                            >
                                <span className="font-medium text-white">
                                    {t(entry.roleKey)}
                                </span>
                                <span className="text-right text-xs text-slate-400">
                                    {t(entry.scopeKey)}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom Contact Bar */}
                <div className="relative z-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-300/80">
                    {school.phone && (
                        <span className="inline-flex items-center gap-1.5 tabular-nums">
                            <AppIcon
                                name="phone"
                                className="h-3.5 w-3.5 text-emerald-400"
                            />
                            <span>{school.phone}</span>
                        </span>
                    )}
                    {school.email && (
                        <span className="inline-flex items-center gap-1.5">
                            <AppIcon
                                name="mail"
                                className="h-3.5 w-3.5 text-emerald-400"
                            />
                            <span>{school.email}</span>
                        </span>
                    )}
                    {school.office_hours && (
                        <span className="inline-flex items-center gap-1.5">
                            <AppIcon
                                name="clock"
                                className="h-3.5 w-3.5 text-emerald-400"
                            />
                            <span>{school.office_hours}</span>
                        </span>
                    )}
                    {school.address && (
                        <span className="inline-flex items-center gap-1.5">
                            <AppIcon
                                name="home"
                                className="h-3.5 w-3.5 text-emerald-400"
                            />
                            <span>{school.address}</span>
                        </span>
                    )}
                    {school.website && websiteHref && (
                        <a
                            href={websiteHref}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 transition hover:text-white"
                        >
                            <AppIcon
                                name="globe"
                                className="h-3.5 w-3.5 text-emerald-400"
                            />
                            <span>{school.website}</span>
                        </a>
                    )}
                    {!school.phone && !school.email && !school.office_hours && (
                        <span>{schoolName}</span>
                    )}
                </div>
            </aside>

            {/* Right Sign-In Wing */}
            <div className="flex flex-1 flex-col justify-between bg-white lg:col-span-6 dark:bg-slate-950">
                {/* Top Utility Header */}
                <header className="flex items-center justify-between gap-3 border-b border-slate-200/70 px-5 py-4 sm:px-8 lg:border-b-0 lg:px-12 lg:pt-9 dark:border-slate-800/80">
                    <div className="flex min-w-0 items-center gap-3 lg:hidden">
                        <AppLogo
                            src={school.logo_url}
                            name={brandName}
                            size="md"
                            className="shrink-0"
                        />
                        <div className="min-w-0">
                            <span className="block truncate font-serif text-lg leading-tight text-slate-900 dark:text-slate-100">
                                {brandName}
                            </span>
                            {school.eiin_number && (
                                <span className="block text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
                                    EIIN {school.eiin_number}
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="ml-auto flex shrink-0 items-center gap-2">
                        <Link
                            href="/"
                            className="mr-2 hidden items-center gap-1.5 text-xs font-medium text-slate-500 transition hover:text-slate-900 lg:inline-flex dark:text-slate-400 dark:hover:text-slate-100"
                        >
                            <AppIcon
                                name="arrow-left"
                                className="h-3.5 w-3.5"
                            />
                            {t('landing.back_home')}
                        </Link>
                        <LanguageSwitcher variant="dashboard" />
                        <ThemeToggle />
                    </div>
                </header>

                {/* Main Form Canvas */}
                <main className="flex flex-1 items-center justify-center px-5 py-10 sm:px-10 lg:px-14">
                    <div className="w-full max-w-[390px]">
                        <div className="mb-8">
                            <h1 className="font-serif text-3xl font-normal tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50">
                                {t('auth.portal_login')}
                            </h1>
                            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                                {t('auth.sign_in_title')}
                            </p>
                        </div>

                        {flash.message && (
                            <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
                                {flash.message}
                            </div>
                        )}
                        {flash.error && (
                            <div className="mb-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300">
                                {flash.error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label
                                    htmlFor="phone"
                                    className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                                >
                                    {t('auth.phone')}
                                </label>
                                <div className="relative mt-2">
                                    <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                                        <AppIcon
                                            name="phone"
                                            className="h-4 w-4"
                                        />
                                    </span>
                                    <input
                                        id="phone"
                                        name="phone"
                                        type="tel"
                                        inputMode="tel"
                                        autoComplete="tel"
                                        required
                                        autoFocus
                                        value={data.phone}
                                        onChange={(e) =>
                                            setData('phone', e.target.value)
                                        }
                                        placeholder="017XXXXXXXX"
                                        className={`block h-12 w-full rounded-xl border bg-slate-50/50 pr-4 pl-10 text-sm tabular-nums transition focus:bg-white focus:ring-2 focus:outline-none dark:bg-slate-900/70 dark:text-slate-100 dark:focus:bg-slate-900 ${
                                            errors.phone
                                                ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200 dark:border-rose-700'
                                                : 'border-slate-300 focus:border-[#006a4e] focus:ring-[#006a4e]/15 dark:border-slate-700 dark:focus:border-emerald-500 dark:focus:ring-emerald-500/20'
                                        }`}
                                    />
                                </div>
                                {errors.phone && (
                                    <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                                        {errors.phone}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="password"
                                    className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                                >
                                    {t('auth.password')}
                                </label>
                                <div className="relative mt-2">
                                    <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                                        <AppIcon
                                            name="lock"
                                            className="h-4 w-4"
                                        />
                                    </span>
                                    <input
                                        id="password"
                                        name="password"
                                        type={
                                            showPassword ? 'text' : 'password'
                                        }
                                        autoComplete="current-password"
                                        required
                                        value={data.password}
                                        onChange={(e) =>
                                            setData('password', e.target.value)
                                        }
                                        placeholder="••••••••"
                                        className={`block h-12 w-full rounded-xl border bg-slate-50/50 pr-11 pl-10 text-sm transition focus:bg-white focus:ring-2 focus:outline-none dark:bg-slate-900/70 dark:text-slate-100 dark:focus:bg-slate-900 ${
                                            errors.password
                                                ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200 dark:border-rose-700'
                                                : 'border-slate-300 focus:border-[#006a4e] focus:ring-[#006a4e]/15 dark:border-slate-700 dark:focus:border-emerald-500 dark:focus:ring-emerald-500/20'
                                        }`}
                                    />
                                    <button
                                        type="button"
                                        className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 transition hover:text-slate-700 dark:hover:text-slate-200"
                                        onClick={() =>
                                            setShowPassword(!showPassword)
                                        }
                                        aria-label={
                                            showPassword
                                                ? 'Hide password'
                                                : 'Show password'
                                        }
                                    >
                                        <AppIcon
                                            name={
                                                showPassword ? 'eye-off' : 'eye'
                                            }
                                            className="h-4 w-4"
                                        />
                                    </button>
                                </div>
                                {errors.password && (
                                    <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                                        {errors.password}
                                    </p>
                                )}
                            </div>

                            <div className="flex items-center justify-between pt-0.5">
                                <label className="flex cursor-pointer items-center gap-2.5">
                                    <input
                                        id="remember"
                                        name="remember"
                                        type="checkbox"
                                        checked={data.remember}
                                        onChange={(e) =>
                                            setData(
                                                'remember',
                                                e.target.checked,
                                            )
                                        }
                                        className="h-4 w-4 rounded border-slate-300 text-[#006a4e] focus:ring-[#006a4e]/25 dark:border-slate-700 dark:bg-slate-900 dark:text-emerald-500"
                                    />
                                    <span className="text-sm text-slate-600 dark:text-slate-400">
                                        {t('auth.remember')}
                                    </span>
                                </label>
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#006a4e] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0f8a68] focus:ring-2 focus:ring-[#006a4e]/30 focus:ring-offset-2 focus:outline-none active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#006a4e] dark:hover:bg-[#0f8a68] dark:focus:ring-emerald-500/40 dark:focus:ring-offset-slate-950"
                            >
                                {processing && (
                                    <AppIcon
                                        name="clock"
                                        className="h-4 w-4 animate-spin"
                                    />
                                )}
                                <span>
                                    {processing
                                        ? t('auth.signing_in')
                                        : t('auth.sign_in')}
                                </span>
                            </button>
                        </form>

                        {/* Demo Credentials Drawer */}
                        <div className="mt-8 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                            <button
                                type="button"
                                onClick={() =>
                                    setShowDemoAccounts(!showDemoAccounts)
                                }
                                aria-expanded={showDemoAccounts}
                                aria-controls="demo-accounts"
                                className="flex w-full items-center justify-between text-xs font-medium text-slate-500 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
                            >
                                <span>{t('auth.quick_demo_accounts')}</span>
                                <AppIcon
                                    name={
                                        showDemoAccounts
                                            ? 'chevron-up'
                                            : 'chevron-down'
                                    }
                                    className="h-4 w-4"
                                />
                            </button>

                            {showDemoAccounts && (
                                <div
                                    id="demo-accounts"
                                    className="mt-3 grid grid-cols-2 gap-2"
                                >
                                    {demoAccounts.map((demo) => {
                                        const isSelected =
                                            data.phone === demo.phone;
                                        return (
                                            <button
                                                key={demo.phone}
                                                type="button"
                                                onClick={() =>
                                                    fillDemo(
                                                        demo.phone,
                                                        demo.password,
                                                    )
                                                }
                                                className={`flex flex-col items-start rounded-xl border px-3 py-2 text-left transition ${
                                                    isSelected
                                                        ? 'border-[#006a4e] bg-emerald-50/70 dark:border-emerald-500 dark:bg-emerald-950/40'
                                                        : 'border-slate-200 bg-slate-50/70 hover:border-slate-300 hover:bg-slate-100/70 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-slate-700'
                                                }`}
                                            >
                                                <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                                                    <span
                                                        className={`h-1.5 w-1.5 rounded-full ${demo.dot}`}
                                                    />
                                                    {t(demo.roleKey)}
                                                </span>
                                                <span className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                                                    {demo.phone}
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </div>

                        {/* Mobile-only Help Note */}
                        {(school.phone || school.email) && (
                            <p className="mt-6 text-center text-xs text-slate-500 lg:hidden dark:text-slate-400">
                                {t('auth.trouble')}{' '}
                                {school.phone && (
                                    <>
                                        {t('auth.at')}{' '}
                                        <span className="font-semibold text-slate-700 dark:text-slate-300">
                                            {school.phone}
                                        </span>
                                    </>
                                )}
                                {school.email && (
                                    <>
                                        {' '}
                                        {t('auth.or')}{' '}
                                        <span className="font-semibold text-slate-700 dark:text-slate-300">
                                            {school.email}
                                        </span>
                                    </>
                                )}
                                .
                            </p>
                        )}
                    </div>
                </main>

                <footer className="flex flex-col gap-1.5 px-5 py-5 text-center text-xs text-slate-400 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12 lg:text-left dark:text-slate-500">
                    <p className="mx-auto max-w-md lg:mx-0">{footerTagline}</p>
                    <p>
                        &copy; {new Date().getFullYear()} {brandName}
                    </p>
                </footer>
            </div>
        </div>
    );
}
