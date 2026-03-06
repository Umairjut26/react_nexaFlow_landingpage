import { Zap, Twitter, Linkedin, Github, Mail } from 'lucide-react';

const footerLinks = {
    Product: ['Features', 'Pricing', 'Changelog', 'Roadmap'],
    Company: ['About', 'Blog', 'Careers', 'Press'],
    Resources: ['Documentation', 'API Reference', 'Community', 'Status'],
    Legal: ['Privacy', 'Terms', 'Security', 'Cookies'],
};

const socials = [
    { Icon: Twitter, label: 'Twitter', id: 'footer-twitter' },
    { Icon: Linkedin, label: 'LinkedIn', id: 'footer-linkedin' },
    { Icon: Github, label: 'GitHub', id: 'footer-github' },
    { Icon: Mail, label: 'Email', id: 'footer-email' },
];

export default function Footer() {
    return (
        <footer className="relative pt-20 pb-10 border-t border-white/5" id="footer">
            <div
                className="orb w-96 h-96 bottom-0 right-0 opacity-05"
                style={{ background: 'radial-gradient(circle, #4f46e5, transparent 70%)' }}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-6 gap-10 mb-16">
                    {/* Brand */}
                    <div className="col-span-2">
                        <a href="#" className="flex items-center gap-2 mb-4" id="footer-logo">
                            <div className="w-9 h-9 rounded-xl glow-btn flex items-center justify-center">
                                <Zap className="w-5 h-5 text-white" />
                            </div>
                            <span
                                className="font-display font-bold text-xl"
                                style={{
                                    background: 'linear-gradient(135deg,#818cf8,#f472b6)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                }}
                            >
                                NexaFlow
                            </span>
                        </a>
                        <p className="text-gray-500 text-sm leading-relaxed mb-6 max-w-xs">
                            The AI-powered automation platform trusted by 12,000+ teams worldwide to streamline workflows and scale operations.
                        </p>
                        <div className="flex items-center gap-3">
                            {socials.map(({ Icon, label, id }) => (
                                <a
                                    key={label}
                                    href="#"
                                    id={id}
                                    aria-label={label}
                                    className="w-9 h-9 rounded-xl glass flex items-center justify-center text-gray-400 hover:text-white hover:border-brand-500/50 transition-all"
                                >
                                    <Icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category}>
                            <p className="text-white font-semibold text-sm mb-4">{category}</p>
                            <ul className="space-y-2">
                                {links.map((link) => (
                                    <li key={link}>
                                        <a
                                            href="#"
                                            className="text-gray-500 text-sm hover:text-gray-200 transition-colors"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5">
                    <p className="text-gray-600 text-sm">
                        © {new Date().getFullYear()} NexaFlow, Inc. All rights reserved.
                    </p>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-gray-500 text-xs">All systems operational</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
