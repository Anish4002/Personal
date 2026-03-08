import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const NAV_LINKS = [
    { href: '#birthday', label: '🎂 Birthday' },
    { href: '#durga-puja', label: '🪔 Puja' },
    { href: '#hangouts', label: '🎬 Nights' },
    { href: '#selfies', label: '📸 Selfies' },
    { href: '#timeline', label: '⏳ Journey' },
    { href: '#message', label: '💬 Letter' },
    { href: '#goodbye', label: '❤️ Goodbye' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const handler = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handler);
        return () => window.removeEventListener('scroll', handler);
    }, []);

    const scrollTo = (e, href) => {
        e.preventDefault();
        setOpen(false);
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <motion.nav
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/85 backdrop-blur-lg shadow-lg' : 'bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
                <a href="#hero" onClick={(e) => scrollTo(e, '#hero')} className="flex items-center gap-2">
                    <Heart className="heartbeat" size={20} fill="#ff7fa0" stroke="#ff7fa0" />
                    <span className="font-cursive text-xl"
                        style={{
                            background: 'linear-gradient(135deg, #f57a4a, #b890ff)',
                            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
                        }}>
                        Bros Forever
                    </span>
                </a>

                {/* Desktop */}
                <div className="hidden lg:flex items-center gap-5">
                    {NAV_LINKS.map((l) => (
                        <a key={l.href} href={l.href} onClick={(e) => scrollTo(e, l.href)}
                            className={`font-body text-xs font-medium transition-colors duration-200 relative group ${scrolled ? 'text-gray-600 hover:text-peach-400' : 'text-white/80 hover:text-white'}`}
                        >
                            {l.label}
                            <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 rounded-full group-hover:w-full transition-all duration-300"
                                style={{ background: 'linear-gradient(135deg, #f8a070, #b890ff)' }} />
                        </a>
                    ))}
                </div>

                {/* Mobile hamburger */}
                <button className="lg:hidden flex flex-col gap-1.5 p-2" onClick={() => setOpen(o => !o)}>
                    {[0, 1, 2].map(i => (
                        <span key={i} className={`w-5 h-0.5 rounded-full block transition-all ${scrolled ? 'bg-gray-600' : 'bg-white'}`} />
                    ))}
                </button>
            </div>

            {open && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                    className="lg:hidden bg-white/95 backdrop-blur border-t border-gray-100 px-4 pb-4">
                    {NAV_LINKS.map(l => (
                        <a key={l.href} href={l.href} onClick={e => scrollTo(e, l.href)}
                            className="block py-3 font-body text-sm text-gray-600 hover:text-peach-400 border-b border-gray-50 transition-colors">
                            {l.label}
                        </a>
                    ))}
                </motion.div>
            )}
        </motion.nav>
    );
}
