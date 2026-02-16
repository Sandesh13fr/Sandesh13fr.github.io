'use client';

import { useState, useEffect } from 'react';

// The 7 repos the user specifically wants displayed
const REPO_NAMES = [
    'blockFiles',
    'RythmIQ_MuHacks',
    'Baymax-AI',
    'FindXVision',
    'GrindChain',
    'Ani-Quoted',
    'Quizker-Quiz-app',
];

// Icon + color per project for visual variety (matching ref.txt style: blue, purple, green, cyan, orange, pink, yellow)
const projectMeta = {
    'blockFiles': { icon: '🔗', color: 'blue' },
    'RythmIQ_MuHacks': { icon: '🎵', color: 'purple' },
    'Baymax-AI': { icon: '🤖', color: 'green' },
    'FindXVision': { icon: '👁️', color: 'cyan' },
    'GrindChain': { icon: '⛓️', color: 'orange' },
    'Ani-Quoted': { icon: '🎌', color: 'pink' },
    'Quizker-Quiz-app': { icon: '❓', color: 'yellow' },
};

const colorMap = {
    blue: { bg: 'rgba(59,130,246,0.1)', text: '#3b82f6' },
    purple: { bg: 'rgba(139,92,246,0.1)', text: '#a78bfa' },
    green: { bg: 'rgba(34,197,94,0.1)', text: '#22c55e' },
    cyan: { bg: 'rgba(6,182,212,0.1)', text: '#06b6d4' },
    orange: { bg: 'rgba(249,115,22,0.1)', text: '#f97316' },
    pink: { bg: 'rgba(236,72,153,0.1)', text: '#ec4899' },
    yellow: { bg: 'rgba(234,179,8,0.1)', text: '#eab308' },
};

export default function Projects() {
    const [repos, setRepos] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('https://api.github.com/users/Sandesh13fr/repos?per_page=100')
            .then((r) => r.json())
            .then((data) => {
                if (Array.isArray(data)) {
                    // Filter to only the user's specified repos, keep order
                    const repoMap = {};
                    data.forEach((r) => { repoMap[r.name] = r; });
                    const ordered = REPO_NAMES.map((name) => repoMap[name]).filter(Boolean);
                    setRepos(ordered);
                }
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    return (
        <section className="space-y-6" id="projects">
            <h2 className="section-title">
                <span className="slash">//</span> Projects
            </h2>

            {loading ? (
                <div className="grid gap-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="h-20 rounded-lg bg-[var(--surface)] border border-[var(--border)] animate-pulse" />
                    ))}
                </div>
            ) : (
                <div className="grid gap-4">
                    {repos.map((repo) => {
                        const meta = projectMeta[repo.name] || { icon: '📁', color: 'blue' };
                        const c = colorMap[meta.color];

                        return (
                            <a
                                key={repo.id}
                                href={repo.html_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group block p-4 rounded-lg border border-[var(--border)] bg-[var(--surface)]/50 hover:bg-[var(--surface)] transition-all duration-300 hover:border-[var(--primary)]/50"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex gap-4">
                                        {/* Colored icon box */}
                                        <div
                                            className="mt-1 h-10 w-10 flex items-center justify-center rounded text-xl shrink-0"
                                            style={{ background: c.bg, color: c.text }}
                                        >
                                            {meta.icon}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-[var(--text)] group-hover:text-[var(--primary)] transition-colors">
                                                {repo.name}
                                            </h3>
                                            <p className="text-sm text-[var(--text-muted)] mt-1">
                                                {repo.description || 'No description available'}
                                            </p>
                                            {/* Tech badges */}
                                            <div className="mt-3 flex flex-wrap gap-2">
                                                {repo.language && (
                                                    <span className="tech-badge">{repo.language}</span>
                                                )}
                                                {repo.topics?.slice(0, 3).map((t) => (
                                                    <span key={t} className="tech-badge">{t}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    {/* Arrow */}
                                    <svg className="w-5 h-5 text-[var(--text-muted)] group-hover:text-[var(--primary)] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                                    </svg>
                                </div>
                            </a>
                        );
                    })}
                </div>
            )}
        </section>
    );
}
