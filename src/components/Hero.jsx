'use client';

import { personalInfo } from '@/data/portfolio';

export default function Hero() {
    return (
        <section className="mt-4 sm:mt-8">
            {/* Banner */}
            <div className="h-36 sm:h-48 w-full rounded-xl overflow-hidden relative border border-[var(--border)] group">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                <img
                    src="/banner.jpg"
                    alt="Banner"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
            </div>

            {/* Avatar — uses negative margin to overlap banner, stays in normal flow */}
            <div className="relative z-20 -mt-10 sm:-mt-12 ml-4 sm:ml-6 mb-4">
                <div className="inline-block relative">
                    <img
                        src="/avatar.png"
                        alt="Sandesh P. Dawkhar"
                        className="w-[72px] h-[72px] sm:w-24 sm:h-24 rounded-2xl border-4 border-[var(--bg)] shadow-xl object-cover"
                    />
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 bg-green-500 rounded-full border-[3px] sm:border-4 border-[var(--bg)] animate-pulse" />
                </div>
            </div>

            {/* Name + Info — all in normal flow, no overlap */}
            <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">{personalInfo.name}</h1>
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--primary)] shrink-0" viewBox="0 0 24 24" fill="currentColor">
                        <path fillRule="evenodd" d="M8.603 3.799A4.49 4.49 0 0112 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 013.498 1.307 4.491 4.491 0 011.307 3.497A4.49 4.49 0 0121.75 12a4.49 4.49 0 01-1.549 3.397 4.491 4.491 0 01-1.307 3.497 4.491 4.491 0 01-3.497 1.307A4.49 4.49 0 0112 21.75a4.49 4.49 0 01-3.397-1.549 4.49 4.49 0 01-3.498-1.307 4.491 4.491 0 01-1.307-3.497A4.49 4.49 0 012.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 011.307-3.497 4.49 4.49 0 013.497-1.307zm7.007 6.387a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
                    </svg>
                </div>

                <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                    building things{' '}
                    <a href={personalInfo.social.github} target="_blank" rel="noopener noreferrer" className="text-[var(--primary)] hover:underline">
                        @Sandesh13fr
                    </a>
                </p>

                {/* Bio with colored highlights */}
                <div className="max-w-xl text-sm sm:text-base leading-relaxed text-gray-300" style={{ fontFamily: "'Inter', sans-serif" }}>
                    A code{' '}
                    <span className="bg-red-900/30 text-red-300 px-1 sm:px-1.5 py-0.5 rounded text-xs sm:text-sm font-medium border border-red-800 whitespace-nowrap">
                        alchemist ⚗️
                    </span>{' '}
                    building things and turning ideas into products. I make web apps, APIs and automations,{' '}
                    <span className="bg-yellow-900/30 text-yellow-300 px-1 sm:px-1.5 py-0.5 rounded text-xs sm:text-sm font-medium border border-yellow-700 whitespace-nowrap">
                        experiment a lot
                    </span>
                    , break stuff on purpose and ship what&apos;s{' '}
                    <span className="bg-white/10 text-white px-1 sm:px-1.5 py-0.5 rounded text-xs sm:text-sm font-medium border border-white/20 whitespace-nowrap">
                        actually useful
                    </span>.
                </div>

                {/* Social icons */}
                <div className="flex items-center gap-3 sm:gap-4 pt-2 flex-wrap">
                    <a href={personalInfo.social.github} target="_blank" rel="noopener noreferrer" className="text-[var(--text-muted)] hover:text-[var(--primary)] transition-colors">
                        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                    </a>
                    <a href={personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-[var(--text-muted)] hover:text-[var(--primary)] transition-colors">
                        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                    </a>
                    <a href={personalInfo.social.email} className="text-[var(--text-muted)] hover:text-[var(--primary)] transition-colors">
                        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
                    </a>

                    <div className="h-4 w-px bg-[var(--border)] mx-1 sm:mx-2" />

                    <a href="https://github.com/Sandesh13fr?tab=repositories" target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-medium text-[var(--text-muted)] hover:text-[var(--primary)] transition-colors group"
                    >
                        <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" /></svg>
                        View Repos
                        <svg className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity -ml-1 group-hover:ml-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                    </a>
                </div>
            </div>
        </section>
    );
}
