import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function HeroSection() {
    const [words] = useState(['Laughing', 'Roaming', 'Memories', 'Adventures', 'Brothers']);
    const [idx, setIdx] = useState(0);
    const [displayed, setDisplayed] = useState('');
    const [typing, setTyping] = useState(true);

    useEffect(() => {
        const word = words[idx];
        let t;
        if (typing) {
            if (displayed.length < word.length) {
                t = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 80);
            } else {
                t = setTimeout(() => setTyping(false), 2000);
            }
        } else {
            if (displayed.length > 0) {
                t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45);
            } else {
                setIdx((i) => (i + 1) % words.length);
                setTyping(true);
            }
        }
        return () => clearTimeout(t);
    }, [displayed, typing, idx, words]);

    return (
        <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background image */}
            <div
                className="absolute inset-0 bg-cover bg-top bg-no-repeat"
                style={{ backgroundImage: "url('/images/festival_kurta.jpg')" }}
            />
            {/* Deep gradient overlay */}
            <div className="absolute inset-0" style={{
                background: 'linear-gradient(135deg, rgba(0,0,0,0.72) 0%, rgba(30,0,60,0.6) 50%, rgba(0,0,0,0.75) 100%)'
            }} />

            {/* Floating particles */}
            {[...Array(14)].map((_, i) => (
                <div
                    key={i}
                    className="particle absolute text-2xl select-none"
                    style={{
                        left: `${(i * 7 + 3) % 100}%`,
                        fontSize: `${Math.random() * 12 + 8}px`,
                        animationDuration: `${10 + i * 1.5}s`,
                        animationDelay: `${i * 1.2}s`,
                    }}
                >
                    {['💫', '❤️', '✨', '🌟', '💕', '⭐'][i % 6]}
                </div>
            ))}

            {/* Glowing orbs */}
            <div className="absolute top-20 left-10 w-64 h-64 rounded-full blur-3xl opacity-20 pointer-events-none"
                style={{ background: '#ff7fa0' }} />
            <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full blur-3xl opacity-15 pointer-events-none"
                style={{ background: '#b890ff' }} />

            {/* Content */}
            <div className="relative z-10 text-center px-4 pb-20 md:pb-0 max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full mb-8 text-sm font-medium text-white/80 border border-white/20 backdrop-blur-sm bg-white/10"
                >
                    <span>🤝</span> A memory for my brother
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 0.2 }}
                    className="font-display text-5xl md:text-7xl font-bold text-white leading-tight mb-6"
                >
                    To My{' '}
                    <span style={{
                        background: 'linear-gradient(135deg, #f8a070, #ff7fa0, #b890ff)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                    }}>
                        Brother
                    </span>
                    <br />
                    From Another Mother
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.45 }}
                    className="font-body text-lg md:text-xl text-white/75 mb-5 max-w-2xl mx-auto"
                >
                    No matter which city life takes you to, our memories stay forever.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="font-cursive text-3xl md:text-4xl mb-10"
                    style={{
                        background: 'linear-gradient(135deg, #f8a070, #b890ff)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                    }}
                >
                    Always {displayed}<span className="animate-pulse text-peach-300">|</span>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                    <a
                        href="#birthday"
                        onClick={(e) => { e.preventDefault(); document.getElementById('birthday')?.scrollIntoView({ behavior: 'smooth' }); }}
                        className="btn-primary text-base"
                    >
                        Explore Our Memories 🎞️
                    </a>
                    <a
                        href="#message"
                        onClick={(e) => { e.preventDefault(); document.getElementById('message')?.scrollIntoView({ behavior: 'smooth' }); }}
                        className="px-8 py-4 rounded-full text-white font-semibold bg-white/10 hover:bg-white/20 border border-white/30 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 text-base"
                    >
                        Read My Letter 💌
                    </a>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                    className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
                >
                    <span className="text-xs text-white/40 tracking-widest uppercase font-body">Scroll</span>
                    <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }} className="text-white/30 text-xl">↓</motion.div>
                </motion.div>
            </div>
        </section>
    );
}
