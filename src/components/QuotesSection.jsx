import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const quotes = [
    {
        text: "True friends are never apart, maybe in distance but never in heart.",
        author: "Helen Kiyar",
        emoji: "💕",
    },
    {
        text: "Some friendships are timeless — a bond that defies every mile between.",
        author: "Anonymous",
        emoji: "✨",
    },
    {
        text: "No matter where life takes us, we will always have our memories.",
        author: "Unknown",
        emoji: "🌸",
    },
    {
        text: "A real friend is one who walks in when the rest of the world walks out.",
        author: "Walter Winchell",
        emoji: "💖",
    },
    {
        text: "Distance means so little when someone means so much.",
        author: "Tom McNeal",
        emoji: "🌟",
    },
    {
        text: "Friendship is the only cement that will ever hold the world together.",
        author: "Woodrow Wilson",
        emoji: "🦋",
    },
];

export default function QuotesSection() {
    const [current, setCurrent] = useState(0);
    const [direction, setDirection] = useState(1);

    useEffect(() => {
        const timer = setInterval(() => {
            setDirection(1);
            setCurrent((c) => (c + 1) % quotes.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const navigate = (dir) => {
        setDirection(dir);
        setCurrent((c) => (c + dir + quotes.length) % quotes.length);
    };

    const variants = {
        enter: (d) => ({ x: d > 0 ? 200 : -200, opacity: 0 }),
        center: { x: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
        exit: (d) => ({ x: d > 0 ? -200 : 200, opacity: 0, transition: { duration: 0.4 } }),
    };

    const q = quotes[current];

    return (
        <section id="quotes" className="relative z-10 py-24 px-4">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <span className="text-4xl mb-4 block">💬</span>
                    <h2 className="section-title">Words From The Heart</h2>
                    <p className="font-body text-gray-500 text-lg">
                        Some words capture exactly what we feel.
                    </p>
                </motion.div>

                <div className="relative">
                    {/* Background decorative circles */}
                    <div className="absolute -inset-10 rounded-full opacity-20 pointer-events-none"
                        style={{ background: 'radial-gradient(circle, #fde8d8 0%, transparent 70%)' }} />

                    <div
                        className="quote-card card-base p-10 md:p-16 text-center relative overflow-hidden min-h-[280px] flex flex-col items-center justify-center"
                        style={{
                            background: 'linear-gradient(135deg, rgba(255,255,255,0.85) 0%, rgba(253,232,216,0.6) 50%, rgba(237,224,255,0.6) 100%)',
                        }}
                    >
                        {/* Large decorative quote mark */}
                        <div className="absolute top-6 left-8 text-8xl font-display text-peach-200/50 leading-none select-none">"</div>
                        <div className="absolute bottom-0 right-8 text-8xl font-display text-lavender-200/50 leading-none select-none">"</div>

                        <AnimatePresence custom={direction} mode="wait">
                            <motion.div
                                key={current}
                                custom={direction}
                                variants={variants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                className="text-center z-10 relative"
                            >
                                <div className="text-5xl mb-6">{q.emoji}</div>
                                <p className="font-display text-2xl md:text-3xl italic text-gray-700 leading-relaxed mb-6">
                                    {q.text}
                                </p>
                                <div className="flex items-center justify-center gap-3">
                                    <div className="h-px w-12" style={{ background: 'linear-gradient(to right, transparent, #f8a070)' }} />
                                    <span className="font-body text-sm text-gray-400 font-medium tracking-wider uppercase">
                                        — {q.author}
                                    </span>
                                    <div className="h-px w-12" style={{ background: 'linear-gradient(to left, transparent, #b890ff)' }} />
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Navigation */}
                    <div className="flex items-center justify-center gap-4 mt-8">
                        <button
                            onClick={() => navigate(-1)}
                            className="w-12 h-12 rounded-full bg-white/80 hover:bg-white shadow-md flex items-center justify-center text-gray-600 hover:text-peach-400 transition-all duration-200 hover:scale-110"
                        >
                            <ChevronLeft size={20} />
                        </button>

                        {/* Dots */}
                        <div className="flex gap-2">
                            {quotes.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                                    className="w-2.5 h-2.5 rounded-full transition-all duration-300"
                                    style={{
                                        background: i === current ? 'linear-gradient(135deg, #f8a070, #b890ff)' : '#e2e8f0',
                                        transform: i === current ? 'scale(1.4)' : 'scale(1)',
                                    }}
                                />
                            ))}
                        </div>

                        <button
                            onClick={() => navigate(1)}
                            className="w-12 h-12 rounded-full bg-white/80 hover:bg-white shadow-md flex items-center justify-center text-gray-600 hover:text-peach-400 transition-all duration-200 hover:scale-110"
                        >
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
