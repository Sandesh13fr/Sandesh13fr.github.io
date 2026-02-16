'use client';

import { personalInfo } from '@/data/portfolio';

export default function Contact() {
    return (
        <section className="pt-10 sm:pt-12 border-t border-[var(--border)]" id="contact">
            <h2 className="text-lg sm:text-xl font-bold text-[var(--text)] mb-2">Have a project in mind?</h2>
            <p className="text-sm text-[var(--text-muted)] mb-6 max-w-lg leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                I&apos;m always open to discussing new opportunities, crazy ideas, or just chatting about tech.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
                <a
                    href={personalInfo.social.email}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[var(--primary)] text-white text-sm font-medium rounded-lg hover:bg-[var(--primary-dark)] transition-colors shadow-lg shadow-red-900/20"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
                    Send an email
                </a>
                <a
                    href={personalInfo.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-[var(--border)] text-[var(--text)] text-sm font-medium rounded-lg hover:bg-white/5 hover:border-[var(--text-muted)] transition-colors"
                >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                    LinkedIn
                </a>
            </div>
        </section>
    );
}
