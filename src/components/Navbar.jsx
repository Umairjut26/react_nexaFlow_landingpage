import { useState, useEffect } from 'react';
import { Menu, X, Zap } from 'lucide-react';

const navLinks = [
    { label: 'Features', href: '#features' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Testimonials', href: '#testimonials' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 30);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                    ? 'glass py-3 shadow-lg shadow-black/30'
                    : 'py-5 bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
                {/* Logo */}
                <a href="#" className="flex items-center gap-2 group" id="nav-logo">
                    <div className="w-9 h-9 rounded-xl glow-btn flex items-center justify-center">
                        <Zap className="w-5 h-5 text-white" />
                    </div>
                    <span
                        className="font-display font-bold text-xl tracking-tight"
                        style={{
                            background: 'linear-gradient(135deg,#818cf8,#f472b6)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                        }}
                    >
                        NexaFlow
                    </span>
                </a>

                {/* Desktop Links */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="nav-link text-sm font-medium text-gray-300 hover:text-white"
                            id={`nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                {/* Desktop CTA */}
                <div className="hidden md:flex items-center gap-3">
                    <a
                        href="#"
                        className="text-sm font-medium text-gray-300 hover:text-white transition-colors px-4 py-2"
                        id="nav-signin"
                    >
                        Sign In
                    </a>
                    <a
                        href="#"
                        className="glow-btn text-sm font-semibold text-white px-5 py-2.5 rounded-xl"
                        id="nav-get-started"
                    >
                        Get Started Free
                    </a>
                </div>

                {/* Mobile Toggle */}
                <button
                    id="nav-mobile-toggle"
                    className="md:hidden glass p-2 rounded-lg text-gray-300"
                    onClick={() => setMobileOpen(!mobileOpen)}
                >
                    {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
            </div>

            {/* Mobile Menu */}
            <div
                className={`md:hidden transition-all duration-300 overflow-hidden ${mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
            >
                <div className="glass mt-2 mx-4 rounded-2xl p-5 flex flex-col gap-4">
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            onClick={() => setMobileOpen(false)}
                            className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
                        >
                            {link.label}
                        </a>
                    ))}
                    <hr className="border-white/10" />
                    <a
                        href="#"
                        className="glow-btn text-sm font-semibold text-white px-5 py-3 rounded-xl text-center"
                    >
                        Get Started Free
                    </a>
                </div>
            </div>
        </header>
    );
}
