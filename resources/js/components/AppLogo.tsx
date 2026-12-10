import React, { useEffect, useId, useState } from 'react';

export interface AppLogoProps {
    src?: string | null;
    name?: string;
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    withText?: boolean;
    subtitle?: string;
    className?: string;
    textClassName?: string;
}

const sizeMap = {
    xs: {
        icon: 'h-6 w-6',
        rounded: 'rounded-md',
        text: 'text-xs',
        sub: 'text-[9px]',
    },
    sm: {
        icon: 'h-8 w-8',
        rounded: 'rounded-lg',
        text: 'text-sm font-bold',
        sub: 'text-[10px]',
    },
    md: {
        icon: 'h-9 w-9',
        rounded: 'rounded-xl',
        text: 'text-base font-bold',
        sub: 'text-xs',
    },
    lg: {
        icon: 'h-12 w-12',
        rounded: 'rounded-2xl',
        text: 'text-lg font-extrabold',
        sub: 'text-xs',
    },
    xl: {
        icon: 'h-16 w-16',
        rounded: 'rounded-2xl',
        text: 'text-xl font-extrabold',
        sub: 'text-sm',
    },
};

/**
 * Built-in SVG vector emblem for instant first-paint without network latency.
 *
 * A charcoal-and-steel-blue academic crest: rising sun behind an open book,
 * framed by a shield. Rendered in the product palette so it sits naturally on
 * the landing page, the sign-in screen, and the dashboard sidebar.
 */
export function DefaultLogoEmblem({
    className = 'h-9 w-9',
}: {
    className?: string;
}) {
    const uid = useId().replace(/[:]/g, '');
    const shell = `crest-shell-${uid}`;
    const accent = `crest-accent-${uid}`;
    const paper = `crest-paper-${uid}`;

    return (
        <svg
            className={className}
            viewBox="0 0 512 512"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <defs>
                <linearGradient id={shell} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#006a4e" />
                    <stop offset="55%" stopColor="#0d3b2e" />
                    <stop offset="100%" stopColor="#091f17" />
                </linearGradient>
                <linearGradient id={accent} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#fde68a" />
                    <stop offset="45%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#d97706" />
                </linearGradient>
                <linearGradient id={paper} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#fbf9f4" />
                    <stop offset="100%" stopColor="#d1fae5" />
                </linearGradient>
            </defs>

            {/* Charcoal squircle */}
            <rect width="512" height="512" rx="116" fill={`url(#${shell})`} />
            <rect
                x="14"
                y="14"
                width="484"
                height="484"
                rx="104"
                fill="none"
                stroke={`url(#${accent})`}
                strokeOpacity="0.5"
                strokeWidth="2.5"
            />
            <rect
                x="27"
                y="27"
                width="458"
                height="458"
                rx="93"
                fill="none"
                stroke="#6ee7b7"
                strokeOpacity="0.2"
                strokeWidth="1.5"
            />

            {/* Shield */}
            <path
                d="M256 74 L404 130 V258 C404 344 338 404 256 434 C174 404 108 344 108 258 V130 Z"
                fill="#0d291f"
                stroke={`url(#${accent})`}
                strokeWidth="7"
                strokeLinejoin="round"
            />
            <path
                d="M256 93 L387 142 V258 C387 333 330 387 256 415 C182 387 125 333 125 258 V142 Z"
                fill="none"
                stroke="#6ee7b7"
                strokeOpacity="0.32"
                strokeWidth="2"
            />

            {/* Rising sun */}
            <g stroke={`url(#${accent})`} strokeWidth="6" strokeLinecap="round">
                <line x1="256" y1="168" x2="256" y2="148" />
                <line x1="289" y1="179" x2="298" y2="161" />
                <line x1="313" y1="203" x2="330" y2="194" />
                <line x1="322" y1="236" x2="341" y2="236" />
                <line x1="313" y1="269" x2="330" y2="278" />
                <line x1="223" y1="179" x2="214" y2="161" />
                <line x1="199" y1="203" x2="182" y2="194" />
                <line x1="190" y1="236" x2="171" y2="236" />
                <line x1="199" y1="269" x2="182" y2="278" />
            </g>
            <circle cx="256" cy="236" r="53" fill={`url(#${accent})`} />
            <circle
                cx="256"
                cy="236"
                r="53"
                fill="none"
                stroke="#fef3c7"
                strokeOpacity="0.45"
                strokeWidth="2"
            />

            {/* Top star */}
            <path
                d="M256 96 L261 107 L272 112 L261 117 L256 128 L251 117 L240 112 L251 107 Z"
                fill={`url(#${accent})`}
            />

            {/* Open book */}
            <path
                d="M256 320 C228 306 188 302 154 310 L154 362 C188 354 228 358 256 372 Z"
                fill={`url(#${paper})`}
            />
            <path
                d="M256 320 C284 306 324 302 358 310 L358 362 C324 354 284 358 256 372 Z"
                fill={`url(#${paper})`}
            />
            <g
                stroke="#6FA3CC"
                strokeOpacity="0.5"
                strokeWidth="3"
                strokeLinecap="round"
            >
                <line x1="178" y1="329" x2="232" y2="333" />
                <line x1="178" y1="343" x2="232" y2="347" />
                <line x1="280" y1="333" x2="334" y2="329" />
                <line x1="280" y1="347" x2="334" y2="343" />
            </g>
            <path
                d="M256 318 V372"
                stroke={`url(#${accent})`}
                strokeWidth="6"
                strokeLinecap="round"
            />
            <path
                d="M154 375 C196 365 228 369 256 381 C284 369 316 365 358 375"
                stroke="#6FA3CC"
                strokeOpacity="0.55"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
            />

            {/* Base diamond */}
            <path
                d="M256 392 L266 404 L256 416 L246 404 Z"
                fill={`url(#${accent})`}
            />
        </svg>
    );
}

export default function AppLogo({
    src,
    name = 'Pathsala SMS',
    size = 'md',
    withText = false,
    subtitle,
    className = '',
    textClassName = '',
}: AppLogoProps) {
    const [imgFailed, setImgFailed] = useState(false);
    const sizeCfg = sizeMap[size];

    useEffect(() => {
        setImgFailed(false);
    }, [src]);

    const mark =
        src && !imgFailed ? (
            <img
                src={src}
                alt={name}
                onError={() => setImgFailed(true)}
                className={`${sizeCfg.icon} ${sizeCfg.rounded} shrink-0 object-cover shadow-sm ring-1 ring-slate-200/60 dark:ring-slate-700/60`}
            />
        ) : (
            <DefaultLogoEmblem
                className={`${sizeCfg.icon} ${sizeCfg.rounded} shrink-0 shadow-md shadow-slate-900/25`}
            />
        );

    if (!withText) {
        return (
            <div className={`inline-flex items-center ${className}`}>
                {mark}
            </div>
        );
    }

    return (
        <div className={`inline-flex items-center gap-3 ${className}`}>
            {mark}
            <div className="min-w-0">
                <span
                    className={`block truncate tracking-tight text-slate-900 dark:text-white ${sizeCfg.text} ${textClassName}`}
                >
                    {name}
                </span>
                {subtitle && (
                    <span
                        className={`block truncate font-medium text-slate-500 dark:text-slate-400 ${sizeCfg.sub}`}
                    >
                        {subtitle}
                    </span>
                )}
            </div>
        </div>
    );
}
