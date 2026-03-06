import { useEffect, useRef } from 'react';

const steps = [
    {
        number: '01',
        emoji: '🔗',
        title: 'Connect Your Tools',
        desc: 'Link your existing apps in seconds using our one-click integrations. No technical knowledge needed.',
        color: 'brand-400',
        borderColor: 'rgba(99,102,241,0.4)',
    },
    {
        number: '02',
        emoji: '🤖',
        title: 'Define Your Workflow',
        desc: 'Use natural language or our visual builder to tell NexaFlow exactly what to automate.',
        color: 'purple-400',
        borderColor: 'rgba(168,85,247,0.4)',
    },
    {
        number: '03',
        emoji: '⚡',
        title: 'AI Takes Over',
        desc: 'Our AI engine executes your workflows 24/7, learns from patterns, and self-optimizes over time.',
        color: 'accent-400',
        borderColor: 'rgba(236,72,153,0.4)',
    },
    {
        number: '04',
        emoji: '📊',
        title: 'Track & Scale',
        desc: 'Monitor performance in real-time and scale your automations with a single click.',
        color: 'emerald-400',
        borderColor: 'rgba(52,211,153,0.4)',
    },
];

export default function HowItWorks() {
    const refs = useRef([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const delay = parseInt(entry.target.dataset.delay || '0');
                        setTimeout(() => entry.target.classList.add('visible'), delay);
                    }
                });
            },
            { threshold: 0.15 }
        );
        refs.current.forEach((el) => el && observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <section id="how-it-works" className="relative py-28 overflow-hidden">
            <div
                className="orb w-96 h-96 bottom-0 left-0 opacity-10"
                style={{ background: 'radial-gradient(circle, #4f46e5, transparent 70%)' }}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div
                    ref={(el) => (refs.current[0] = el)}
                    data-delay="0"
                    className="text-center mb-20 section-reveal"
                >
                    <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-4">
                        <span className="w-2 h-2 rounded-full bg-accent-400 animate-pulse" />
                        <span className="text-xs font-semibold text-accent-300 uppercase tracking-widest">
                            How It Works
                        </span>
                    </div>
                    <h2 className="font-display font-bold text-4xl sm:text-5xl text-white mb-4">
                        Up and running in
                        <br />
                        <span className="glow-text">under 5 minutes</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-xl mx-auto">
                        Four simple steps to transform how your team works. No complexity, no friction.
                    </p>
                </div>

                {/* Steps */}
                <div className="relative">
                    {/* Connecting line */}
                    <div className="absolute top-16 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/30 to-transparent hidden lg:block" />

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {steps.map((step, i) => (
                            <div
                                key={step.number}
                                ref={(el) => (refs.current[i + 1] = el)}
                                data-delay={`${i * 150}`}
                                className="relative flex flex-col items-center text-center section-reveal"
                                id={`step-${i + 1}`}
                            >
                                {/* Number bubble */}
                                <div
                                    className="relative w-16 h-16 rounded-2xl glass flex items-center justify-center mb-6 z-10"
                                    style={{ border: `1px solid ${step.borderColor}`, boxShadow: `0 0 25px ${step.borderColor}` }}
                                >
                                    <span className="text-3xl">{step.emoji}</span>
                                    <div
                                        className="absolute -top-3 -right-3 w-7 h-7 rounded-full bg-dark-800 flex items-center justify-center text-xs font-bold"
                                        style={{ border: `1px solid ${step.borderColor}`, color: `var(--tw-gradient-from, #818cf8)` }}
                                    >
                                        {step.number}
                                    </div>
                                </div>

                                <h3 className="font-display font-semibold text-xl text-white mb-3">
                                    {step.title}
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
