import { ArrowRight, Play, Star } from 'lucide-react';

export default function Hero() {
    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
        >
            {/* Background orbs */}
            <div
                className="orb w-[600px] h-[600px] top-[-150px] left-[-200px] opacity-30"
                style={{ background: 'radial-gradient(circle, #4f46e5 0%, transparent 70%)' }}
            />
            <div
                className="orb w-[500px] h-[500px] bottom-[-100px] right-[-150px] opacity-25"
                style={{ background: 'radial-gradient(circle, #db2777 0%, transparent 70%)' }}
            />
            <div
                className="orb w-[300px] h-[300px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10"
                style={{ background: 'radial-gradient(circle, #7c3aed 0%, transparent 70%)' }}
            />

            {/* Grid background */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(99,102,241,1) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,1) 1px, transparent 1px)',
                    backgroundSize: '60px 60px',
                }}
            />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center py-20">
                {/* Left Column - Text */}
                <div className="flex flex-col items-start">
                    {/* Badge */}
                    <div
                        id="hero-badge"
                        className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6 shimmer"
                    >
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        <span className="text-xs font-semibold text-gray-300 tracking-wide uppercase">
                            #1 AI Workflow Platform of 2025
                        </span>
                    </div>

                    {/* Main Heading */}
                    <h1
                        id="hero-heading"
                        className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-tight text-white mb-6"
                    >
                        Automate Your
                        <br />
                        <span className="glow-text">Workflow</span>
                        <br />
                        with AI Power
                    </h1>

                    {/* Subheading */}
                    <p className="text-lg text-gray-400 leading-relaxed max-w-lg mb-8">
                        NexaFlow combines cutting-edge AI with intuitive automation to help
                        teams ship faster, scale effortlessly, and focus on what truly
                        matters — building great products.
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-10">
                        <a
                            href="#"
                            id="hero-cta-primary"
                            className="glow-btn text-white font-semibold px-8 py-4 rounded-2xl flex items-center gap-2 group"
                        >
                            Start for Free
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a
                            href="#"
                            id="hero-cta-video"
                            className="outline-btn text-gray-300 font-medium px-6 py-4 rounded-2xl flex items-center gap-2 group"
                        >
                            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-brand-500/30 transition-colors">
                                <Play className="w-3 h-3 text-white fill-white ml-0.5" />
                            </div>
                            Watch Demo
                        </a>
                    </div>

                    {/* Social proof */}
                    <div className="flex items-center gap-4">
                        <div className="flex -space-x-2">
                            {['bg-brand-400', 'bg-accent-500', 'bg-emerald-500', 'bg-amber-500', 'bg-cyan-500'].map(
                                (bg, i) => (
                                    <div
                                        key={i}
                                        className={`w-9 h-9 rounded-full ${bg} border-2 border-dark-900 flex items-center justify-center text-xs font-bold text-dark-900`}
                                    >
                                        {String.fromCharCode(65 + i)}
                                    </div>
                                )
                            )}
                        </div>
                        <div>
                            <div className="flex items-center gap-1 mb-0.5">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                                ))}
                            </div>
                            <p className="text-xs text-gray-400">
                                <span className="text-white font-semibold">12,000+</span> teams already onboard
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right Column - Hero Image */}
                <div className="relative flex items-center justify-center">
                    <div className="relative animate-float">
                        {/* Glow ring behind image */}
                        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-brand-500/20 to-accent-500/20 blur-2xl scale-110" />
                        <div className="absolute inset-0 rounded-3xl border border-brand-500/20" />

                        <img
                            src="/hero.png"
                            alt="NexaFlow AI Dashboard"
                            id="hero-image"
                            className="relative w-full max-w-xl rounded-3xl shadow-2xl shadow-brand-900/50 object-cover"
                            style={{ filter: 'brightness(0.95) saturate(1.1)' }}
                        />

                        {/* Floating stat cards */}
                        <div
                            id="hero-stat-card-1"
                            className="absolute -left-6 top-1/4 glass px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3 animate-float"
                            style={{ animationDelay: '1s' }}
                        >
                            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                                <span className="text-emerald-400 text-lg">📈</span>
                            </div>
                            <div>
                                <p className="text-white font-bold text-sm">+340%</p>
                                <p className="text-gray-400 text-xs">Productivity</p>
                            </div>
                        </div>

                        <div
                            id="hero-stat-card-2"
                            className="absolute -right-6 bottom-1/4 glass px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3 animate-float"
                            style={{ animationDelay: '2s' }}
                        >
                            <div className="w-10 h-10 rounded-xl bg-brand-500/20 flex items-center justify-center">
                                <span className="text-brand-400 text-lg">⚡</span>
                            </div>
                            <div>
                                <p className="text-white font-bold text-sm">10x Faster</p>
                                <p className="text-gray-400 text-xs">Automation</p>
                            </div>
                        </div>

                        <div
                            id="hero-stat-card-3"
                            className="absolute -top-4 right-1/4 glass px-4 py-2 rounded-2xl shadow-xl flex items-center gap-2 animate-float"
                            style={{ animationDelay: '0.5s' }}
                        >
                            <span className="text-accent-400 text-sm">🤖</span>
                            <p className="text-white font-semibold text-xs">AI Powered</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
