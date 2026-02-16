'use client';

import { useMemo } from 'react';

export default function GitHubActivity() {
    // Generate a contribution-like grid (purely decorative, matching ref.txt)
    const grid = useMemo(() => {
        const weeks = [];
        const levels = [
            'bg-white/5',
            'bg-green-900',
            'bg-green-700',
            'bg-green-500',
            'bg-green-400',
        ];
        // Seed-based pseudo-random for consistent SSR/CSR
        let seed = 42;
        const rand = () => {
            seed = (seed * 16807) % 2147483647;
            return seed / 2147483647;
        };

        for (let w = 0; w < 45; w++) {
            const days = [];
            for (let d = 0; d < 7; d++) {
                const r = rand();
                let lvl = 0;
                if (r > 0.85) lvl = 4;
                else if (r > 0.7) lvl = 3;
                else if (r > 0.5) lvl = 2;
                else if (r > 0.3) lvl = 1;
                days.push(levels[lvl]);
            }
            weeks.push(days);
        }
        return weeks;
    }, []);

    return (
        <section className="space-y-6">
            <h2 className="section-title flex items-center justify-between">
                <span className="flex items-center gap-2">
                    <span className="slash">//</span> GitHub Activity
                </span>
                <span className="text-xs font-normal normal-case text-[var(--text-muted)]">
                    <a href="https://github.com/Sandesh13fr" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--primary)] transition-colors">
                        @Sandesh13fr
                    </a>
                </span>
            </h2>

            <div className="p-4 rounded-lg border border-[var(--border)] bg-[var(--surface)]/30 overflow-hidden">
                <div className="flex gap-[3px] overflow-x-auto pb-2">
                    {grid.map((week, wi) => (
                        <div key={wi} className="flex flex-col gap-[3px]">
                            {week.map((level, di) => (
                                <div key={di} className={`w-3 h-3 rounded-[1px] ${level}`} />
                            ))}
                        </div>
                    ))}
                </div>

                {/* Legend */}
                <div className="flex justify-end items-center gap-2 mt-2 text-xs text-[var(--text-muted)]">
                    <span>Less</span>
                    <div className="flex gap-[2px]">
                        <div className="w-2.5 h-2.5 rounded-[1px] bg-white/5" />
                        <div className="w-2.5 h-2.5 rounded-[1px] bg-green-900" />
                        <div className="w-2.5 h-2.5 rounded-[1px] bg-green-700" />
                        <div className="w-2.5 h-2.5 rounded-[1px] bg-green-500" />
                        <div className="w-2.5 h-2.5 rounded-[1px] bg-green-400" />
                    </div>
                    <span>More</span>
                </div>
            </div>
        </section>
    );
}
