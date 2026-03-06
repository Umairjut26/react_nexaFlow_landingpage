import { useEffect, useRef } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function CTA() {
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
        <section id="cta" className="relative py-28 overflow-hidden">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div
                    ref={ref}
                    className="relative rounded-3xl p-12 sm:p-20 text-center overflow-hidden section-reveal"
                    style={{
                        background: 'linear-gradient(135deg, rgba(79,70,229,0.25) 0%, rgba(124,58,237,0.2) 50%, rgba(219,39,119,0.2) 100%)',
                        border: '1px solid rgba(99,102,241,0.3)',
                        boxShadow: '0 0 80px rgba(79,70,229,0.15), 0 0 160px rgba(219,39,119,0.1)',
                    }}
                >
                    {/* Inner glow */}
                    <div
                        className="orb w-80 h-80 -top-20 -left-20 opacity-30"
                        style={{ background: 'radial-gradient(circle, #4f46e5, transparent 70%)' }}
                    />
                    <div
                        className="orb w-80 h-80 -bottom-20 -right-20 opacity-25"
                        style={{ background: 'radial-gradient(circle, #db2777, transparent 70%)' }}
                    />

                    <div className="relative">
                        <div className="inline-flex items-center gap-2 glass px-5 py-2.5 rounded-full mb-6">
                            <Sparkles className="w-4 h-4 text-brand-300" />
                            <span className="text-sm font-semibold text-brand-300">
                                Limited Time Offer — 50% Off First 3 Months
                            </span>
                        </div>

                        <h2 className="font-display font-bold text-4xl sm:text-6xl text-white mb-6 leading-tight">
                            Ready to transform
                            <br />
                            <span className="glow-text">how you work?</span>
                        </h2>

                        <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
                            Join over 12,000 teams that use NexaFlow to automate their workflows,
                            ship products faster, and scale their business effortlessly.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <a
                                href="#"
                                id="cta-primary"
                                className="glow-btn text-white font-bold px-10 py-4 rounded-2xl flex items-center gap-2 group text-lg"
                            >
                                Start Free — No Credit Card
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </a>
                            <a
                                href="#"
                                id="cta-secondary"
                                className="text-gray-300 font-medium px-6 py-4 rounded-2xl outline-btn flex items-center gap-2"
                            >
                                Schedule a Demo
                            </a>
                        </div>

                        <p className="text-gray-600 text-sm mt-6">
                            14-day free trial · No credit card · Cancel anytime
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
