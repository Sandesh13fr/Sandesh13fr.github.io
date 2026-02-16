'use client';

import { experience, education } from '@/data/portfolio';

export default function Experience() {
    return (
        <section className="space-y-6">
            <h2 className="section-title">
                <span className="slash">//</span> Experience
            </h2>

            <div className="space-y-6">
                {experience.map((entry, i) => (
                    <div key={i} className="group flex gap-4 sm:gap-6">
                        {/* Left column: dot + date */}
                        <div className="flex flex-col items-center shrink-0 pt-1">
                            <div className={`w-3 h-3 rounded-full shrink-0 ${i === 0 ? 'bg-[var(--primary)]' : 'border-2 border-[var(--border)] group-hover:border-[var(--primary)] transition-colors'}`} />
                            <div className="w-px flex-1 bg-[var(--border)] mt-2" />
                        </div>

                        {/* Right column: content */}
                        <div className="pb-2 min-w-0">
                            <span className="text-[11px] text-[var(--text-muted)] font-medium tabular-nums">{entry.period}</span>
                            <h3 className="font-bold text-[var(--text)] mt-1">
                                {entry.role}{' '}
                                <span className="text-[var(--text-muted)] font-normal text-sm">at {entry.company}</span>
                            </h3>
                            <p className="text-sm text-gray-400 mt-1 leading-relaxed">{entry.highlights[0]}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
