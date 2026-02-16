'use client';

export default function Stack() {
    const techs = [
        'JavaScript', 'Python', 'Java', 'C++', 'React', 'Next.js',
        'Node.js', 'Express', 'FastAPI', 'Tailwind CSS', 'MongoDB',
        'PostgreSQL', 'Redis', 'Docker', 'Git', 'Postman', 'Figma', 'n8n',
    ];

    return (
        <section className="space-y-6" id="stack">
            <h2 className="section-title">
                <span className="slash">//</span> Stack
            </h2>
            <div className="flex flex-wrap gap-2">
                {techs.map((t) => (
                    <span key={t} className="stack-badge">{t}</span>
                ))}
            </div>
        </section>
    );
}
