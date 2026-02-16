'use client';

import { useState, useEffect } from 'react';
import { navLinks } from '@/data/portfolio';

export default function Navbar() {
    const [time, setTime] = useState('');
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const tick = () => {
            const now = new Date();
            const t = now.toLocaleTimeString('en-US', { hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' });
            setTime(t);
        };
        tick();
        const id = setInterval(tick, 1000);
        return () => clearInterval(id);
    }, []);

    const tz = (() => {
        const offset = -(new Date().getTimezoneOffset()) / 60;
        return `GMT${offset >= 0 ? '+' : ''}${offset}`;
    })();

    return (
        <header className="container py-6 sm:py-8">
            <div className="flex justify-between items-center gap-4 text-sm text-[var(--text-muted)]">
                {/* Clock */}
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                    <span>⏱</span>
                    <span className="tabular-nums">{time}</span>
                    <span className="opacity-50 hidden sm:inline">// {tz}</span>
                </div>

                {/* Desktop nav */}
                <nav className="hidden sm:flex items-center gap-4 md:gap-6">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="hover:text-[var(--primary)] transition-colors hover:underline decoration-[var(--primary)] decoration-2 underline-offset-4"
                        >
                            /{link.label}
                        </a>
                    ))}
                </nav>

                {/* Mobile menu button */}
                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="sm:hidden p-2 rounded-md text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
                    aria-label="Toggle menu"
                >
                    {mobileOpen ? (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                    ) : (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" /></svg>
                    )}
                </button>
            </div>

            {/* Mobile nav dropdown */}
            {mobileOpen && (
                <nav className="sm:hidden mt-4 pb-2 border-t border-[var(--border)] pt-4 flex flex-col gap-3 text-sm text-[var(--text-muted)]">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={() => setMobileOpen(false)}
                            className="hover:text-[var(--primary)] transition-colors py-1"
                        >
                            /{link.label}
                        </a>
                    ))}
                </nav>
            )}
        </header>
    );
}
