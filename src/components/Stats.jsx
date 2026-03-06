import { useEffect, useRef } from 'react';

const stats = [
    { value: '12K+', label: 'Teams Worldwide' },
    { value: '500+', label: 'App Integrations' },
    { value: '99.9%', label: 'Uptime SLA' },
    { value: '340%', label: 'Avg. Productivity Boost' },
];

const logos = ['Stripe', 'Notion', 'Shopify', 'Figma', 'Slack', 'Salesforce', 'GitHub'];

export default function Stats() {
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('visible'); },
            { threshold: 0.1 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section id="stats" className="relative py-20 border-y border-white/5 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Stats */}
                <div
                    ref={ref}
                    className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16 section-reveal"
                >
                    {stats.map((s, i) => (
                        <div key={s.label} className="text-center" id={`stat-${i}`}>
                            <p
                                className="font-display font-bold text-4xl sm:text-5xl mb-2"
                                style={{
                                    background: 'linear-gradient(135deg, #818cf8 0%, #c084fc 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                }}
                            >
                                {s.value}
                            </p>
                            <p className="text-gray-400 text-sm">{s.label}</p>
                        </div>
                    ))}
                </div>

                {/* Divider */}
                <p className="text-center text-gray-600 text-sm uppercase tracking-widest mb-8">
                    Trusted by innovative teams at
                </p>

                {/* Logo Marquee */}
                <div className="flex items-center justify-center flex-wrap gap-8 sm:gap-12">
                    {logos.map((logo) => (
                        <span
                            key={logo}
                            className="text-gray-600 font-display font-semibold text-lg hover:text-gray-300 transition-colors cursor-default select-none"
                        >
                            {logo}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}
