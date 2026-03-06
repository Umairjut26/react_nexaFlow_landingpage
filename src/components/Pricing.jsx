import { useEffect, useRef } from 'react';
import { Check, Zap, Shield, Star } from 'lucide-react';

const plans = [
    {
        name: 'Starter',
        icon: Zap,
        price: 29,
        desc: 'Perfect for freelancers and small teams just getting started.',
        features: [
            '5 Active Workflows',
            '1,000 Automation Runs/mo',
            '10 App Integrations',
            'Basic Analytics',
            'Email Support',
        ],
        cta: 'Start Free Trial',
        highlight: false,
        gradient: 'from-gray-700/50 to-gray-800/50',
        borderColor: 'rgba(255,255,255,0.08)',
    },
    {
        name: 'Pro',
        icon: Star,
        price: 79,
        desc: 'For growing teams who need more power and flexibility.',
        features: [
            'Unlimited Workflows',
            '50,000 Automation Runs/mo',
            '100+ App Integrations',
            'Advanced AI Analytics',
            'Priority Support',
            'Team Collaboration',
            'Custom Webhooks',
        ],
        cta: 'Get Started',
        highlight: true,
        badge: 'Most Popular',
        gradient: 'from-brand-600/30 to-accent-600/20',
        borderColor: 'rgba(99,102,241,0.4)',
    },
    {
        name: 'Enterprise',
        icon: Shield,
        price: 199,
        desc: 'For large organizations with advanced security and scale needs.',
        features: [
            'Everything in Pro',
            'Unlimited Automation Runs',
            'Custom Integrations',
            'SSO & SAML Auth',
            'Dedicated Account Manager',
            'SLA Guarantee',
            'On-Premise Option',
        ],
        cta: 'Contact Sales',
        highlight: false,
        gradient: 'from-gray-700/50 to-gray-800/50',
        borderColor: 'rgba(255,255,255,0.08)',
    },
];

export default function Pricing() {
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
            { threshold: 0.1 }
        );
        refs.current.forEach((el) => el && observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <section id="pricing" className="relative py-28 overflow-hidden">
            <div
                className="orb w-96 h-96 top-10 right-0 opacity-15"
                style={{ background: 'radial-gradient(circle, #ec4899, transparent 70%)' }}
            />
            <div
                className="orb w-80 h-80 bottom-10 left-10 opacity-10"
                style={{ background: 'radial-gradient(circle, #4f46e5, transparent 70%)' }}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div
                    ref={(el) => (refs.current[0] = el)}
                    data-delay="0"
                    className="text-center mb-16 section-reveal"
                >
                    <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-4">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-xs font-semibold text-emerald-300 uppercase tracking-widest">
                            Pricing
                        </span>
                    </div>
                    <h2 className="font-display font-bold text-4xl sm:text-5xl text-white mb-4">
                        Simple, transparent
                        <br />
                        <span className="glow-text">pricing for all</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-xl mx-auto">
                        No hidden fees, no surprises. Start free and upgrade when you grow.
                    </p>
                </div>

                {/* Cards */}
                <div className="grid md:grid-cols-3 gap-8 items-center">
                    {plans.map((plan, i) => {
                        const Icon = plan.icon;
                        return (
                            <div
                                key={plan.name}
                                ref={(el) => (refs.current[i + 1] = el)}
                                data-delay={`${i * 120}`}
                                id={`pricing-${plan.name.toLowerCase()}`}
                                className={`relative rounded-3xl p-8 section-reveal transition-all duration-300 bg-gradient-to-br ${plan.gradient} ${plan.highlight ? 'scale-105 shadow-2xl shadow-brand-900/50' : ''
                                    }`}
                                style={{ border: `1px solid ${plan.borderColor}` }}
                            >
                                {plan.badge && (
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 glow-btn text-white text-xs font-bold px-5 py-1.5 rounded-full">
                                        {plan.badge}
                                    </div>
                                )}

                                <div className="flex items-center gap-3 mb-4">
                                    <div
                                        className={`w-10 h-10 rounded-xl flex items-center justify-center ${plan.highlight
                                                ? 'bg-gradient-to-br from-brand-500 to-accent-500'
                                                : 'bg-white/10'
                                            }`}
                                    >
                                        <Icon className="w-5 h-5 text-white" />
                                    </div>
                                    <div>
                                        <p className="font-display font-bold text-white">{plan.name}</p>
                                    </div>
                                </div>

                                <p className="text-gray-400 text-sm mb-6">{plan.desc}</p>

                                <div className="flex items-end gap-1 mb-8">
                                    <span className="text-gray-400 text-lg font-medium mb-1">$</span>
                                    <span className="font-display font-bold text-5xl text-white">{plan.price}</span>
                                    <span className="text-gray-400 text-sm mb-2">/month</span>
                                </div>

                                <ul className="space-y-3 mb-8">
                                    {plan.features.map((f) => (
                                        <li key={f} className="flex items-center gap-3 text-sm text-gray-300">
                                            <div
                                                className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${plan.highlight ? 'bg-brand-500/30' : 'bg-white/10'
                                                    }`}
                                            >
                                                <Check className={`w-3 h-3 ${plan.highlight ? 'text-brand-300' : 'text-gray-400'}`} />
                                            </div>
                                            {f}
                                        </li>
                                    ))}
                                </ul>

                                <a
                                    href="#"
                                    className={`w-full block text-center font-semibold py-3.5 rounded-xl transition-all duration-300 ${plan.highlight
                                            ? 'glow-btn text-white'
                                            : 'outline-btn text-gray-300 hover:text-white'
                                        }`}
                                >
                                    {plan.cta}
                                </a>
                            </div>
                        );
                    })}
                </div>

                {/* Footer note */}
                <p className="text-center text-gray-500 text-sm mt-10">
                    All plans include a <span className="text-white font-medium">14-day free trial</span>. No credit card required.
                </p>
            </div>
        </section>
    );
}
