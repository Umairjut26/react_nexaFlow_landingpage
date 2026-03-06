import { useEffect, useRef } from 'react';
import {
    Zap, Shield, BarChart2, Globe, Settings, MessageSquare,
} from 'lucide-react';

const features = [
    {
        icon: Zap,
        color: 'from-brand-500 to-violet-500',
        glow: 'rgba(99,102,241,0.3)',
        title: 'Lightning Automation',
        desc: 'Build powerful automation pipelines in minutes, not months. Our drag-and-drop builder requires zero coding.',
    },
    {
        icon: Shield,
        color: 'from-emerald-500 to-teal-500',
        glow: 'rgba(16,185,129,0.3)',
        title: 'Enterprise Security',
        desc: 'Bank-grade encryption, SOC2 Type II compliance, and advanced access controls keep your data safe.',
    },
    {
        icon: BarChart2,
        color: 'from-amber-500 to-orange-500',
        glow: 'rgba(245,158,11,0.3)',
        title: 'Real-Time Analytics',
        desc: 'Get instant insights with AI-powered dashboards. Track KPIs, spot trends, and make smarter decisions.',
    },
    {
        icon: Globe,
        color: 'from-cyan-500 to-blue-500',
        glow: 'rgba(6,182,212,0.3)',
        title: 'Global Integration',
        desc: 'Connect 500+ apps seamlessly. From Slack to Salesforce, NexaFlow plays nicely with your entire stack.',
    },
    {
        icon: Settings,
        color: 'from-accent-500 to-rose-500',
        glow: 'rgba(236,72,153,0.3)',
        title: 'Smart Configuration',
        desc: 'Self-learning AI adapts workflows over time, continuously optimizing for speed and efficiency.',
    },
    {
        icon: MessageSquare,
        color: 'from-purple-500 to-indigo-500',
        glow: 'rgba(168,85,247,0.3)',
        title: 'AI Chat Assistant',
        desc: 'Ask questions in plain English. Our AI assistant interprets commands and executes tasks instantly.',
    },
];

function FeatureCard({ feature, index }) {
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, index * 100);
                }
            },
            { threshold: 0.1 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [index]);

    const Icon = feature.icon;

    return (
        <div
            ref={ref}
            className="glass-card rounded-2xl p-6 section-reveal"
            id={`feature-card-${index}`}
        >
            <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4`}
                style={{ boxShadow: `0 0 20px ${feature.glow}` }}
            >
                <Icon className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-display font-semibold text-lg text-white mb-2">
                {feature.title}
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
        </div>
    );
}

export default function Features() {
    const titleRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) entry.target.classList.add('visible');
            },
            { threshold: 0.1 }
        );
        if (titleRef.current) observer.observe(titleRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section id="features" className="relative py-28 overflow-hidden">
            {/* Subtle orb */}
            <div
                className="orb w-96 h-96 top-0 right-0 opacity-10"
                style={{ background: 'radial-gradient(circle, #7c3aed, transparent 70%)' }}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div ref={titleRef} className="text-center mb-16 section-reveal">
                    <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-4">
                        <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
                        <span className="text-xs font-semibold text-brand-300 uppercase tracking-widest">
                            Features
                        </span>
                    </div>
                    <h2 className="font-display font-bold text-4xl sm:text-5xl text-white mb-4">
                        Everything you need to
                        <br />
                        <span className="glow-text">scale your business</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Powerful features designed for modern teams. Automate the mundane,
                        amplify the meaningful.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((f, i) => (
                        <FeatureCard key={f.title} feature={f} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
