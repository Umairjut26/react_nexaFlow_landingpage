import { useEffect, useRef } from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
    {
        name: 'Sarah Mitchell',
        role: 'CTO at Veritas Labs',
        avatar: 'SM',
        avatarBg: 'from-brand-400 to-purple-500',
        rating: 5,
        text: "NexaFlow cut our deployment pipeline in half. The AI learns our patterns and suggests optimizations we'd never have thought of ourselves. Absolutely game-changing.",
    },
    {
        name: 'James Rodriguez',
        role: 'Head of Ops at ScaleUp',
        avatar: 'JR',
        avatarBg: 'from-cyan-400 to-blue-500',
        rating: 5,
        text: 'We replaced 3 separate tools with NexaFlow and saw an immediate 40% reduction in manual tasks. The ROI was visible within the first month.',
    },
    {
        name: 'Priya Sharma',
        role: 'Founder of NoCodeHQ',
        avatar: 'PS',
        avatarBg: 'from-accent-400 to-rose-500',
        rating: 5,
        text: "As a no-code advocate, NexaFlow is everything I've been waiting for. Ultra powerful yet incredibly simple to use. My whole team adopted it in a day.",
    },
    {
        name: 'Alex Chen',
        role: 'Engineering Lead at Techflow',
        avatar: 'AC',
        avatarBg: 'from-emerald-400 to-teal-500',
        rating: 5,
        text: 'The integration ecosystem is unmatched. We connected 15 tools in an afternoon. The AI assistant genuinely understands our complex workflows.',
    },
    {
        name: 'Emma Thompson',
        role: 'Product Manager at Orbit',
        avatar: 'ET',
        avatarBg: 'from-amber-400 to-orange-500',
        rating: 5,
        text: 'NexaFlow transformed how we ship products. Automated testing, deployment, and monitoring — all in one place. Our team velocity tripled.',
    },
    {
        name: 'Marcus Williams',
        role: 'CEO at DataPulse',
        avatar: 'MW',
        avatarBg: 'from-violet-400 to-indigo-500',
        rating: 5,
        text: "I've tried every automation tool on the market. Nothing comes close to NexaFlow's intelligence. It's like having an extra senior engineer on the team.",
    },
];

function TestimonialCard({ t, index }) {
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setTimeout(() => entry.target.classList.add('visible'), index * 80);
                }
            },
            { threshold: 0.1 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [index]);

    return (
        <div
            ref={ref}
            className="glass-card rounded-2xl p-6 section-reveal"
            id={`testimonial-${index}`}
        >
            <Quote className="w-8 h-8 text-brand-400/40 mb-4" />
            <p className="text-gray-300 text-sm leading-relaxed mb-6">"{t.text}"</p>
            <div className="flex items-center gap-3">
                <div
                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.avatarBg} flex items-center justify-center text-xs font-bold text-white`}
                >
                    {t.avatar}
                </div>
                <div>
                    <p className="text-white font-semibold text-sm">{t.name}</p>
                    <p className="text-gray-500 text-xs">{t.role}</p>
                </div>
                <div className="ml-auto flex gap-0.5">
                    {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                    ))}
                </div>
            </div>
        </div>
    );
}

export default function Testimonials() {
    const titleRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('visible'); },
            { threshold: 0.1 }
        );
        if (titleRef.current) observer.observe(titleRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section id="testimonials" className="relative py-28 overflow-hidden">
            <div
                className="orb w-96 h-96 top-0 left-1/2 -translate-x-1/2 opacity-10"
                style={{ background: 'radial-gradient(circle, #7c3aed, transparent 70%)' }}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div ref={titleRef} className="text-center mb-16 section-reveal">
                    <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-4">
                        <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
                        <span className="text-xs font-semibold text-yellow-300 uppercase tracking-widest">
                            Testimonials
                        </span>
                    </div>
                    <h2 className="font-display font-bold text-4xl sm:text-5xl text-white mb-4">
                        Loved by
                        <span className="glow-text"> 12,000+ teams</span>
                        <br />
                        worldwide
                    </h2>
                    <p className="text-gray-400 text-lg max-w-xl mx-auto">
                        Don't take our word for it — hear what our customers have to say.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {testimonials.map((t, i) => (
                        <TestimonialCard key={t.name} t={t} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
