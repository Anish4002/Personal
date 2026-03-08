import React from 'react';
import { motion } from 'framer-motion';

const hangoutCards = [
    {
        emoji: '🎬',
        title: 'Movie Nights',
        caption: 'Movie nights that turned into life discussions.',
        desc: 'What started as a film turned into philosophy sessions. No story, just brothers figuring out life.',
        color: '#3b0764',
        glow: '#7c3aed',
    },
    {
        emoji: '🌙',
        title: 'Late Night Talks',
        caption: 'Some of the best therapy sessions happen with friends.',
        desc: 'No agenda, no planning — just late nights, random vibes, and the kind of honesty that only comes after midnight.',
        color: '#1e1b4b',
        glow: '#4f46e5',
    },
    {
        emoji: '🍕',
        title: 'Random Plans',
        caption: '"Bhai let\'s just go somewhere" and we actually went.',
        desc: 'Those spontaneous evenings that became core memories. No planning needed — just two idiots and good energy.',
        color: '#3d1900',
        glow: '#f97316',
    },
];

export default function LateNightSection() {
    return (
        <section id="hangouts" className="relative z-10 py-24 px-4" style={{
            background: 'linear-gradient(180deg, #05000f 0%, #0d0020 50%, #05000f 100%)'
        }}>
            {/* Stars */}
            {[...Array(20)].map((_, i) => (
                <div key={i} className="absolute rounded-full bg-white pointer-events-none"
                    style={{
                        width: `${Math.random() * 2 + 1}px`,
                        height: `${Math.random() * 2 + 1}px`,
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        opacity: Math.random() * 0.6 + 0.2,
                        animation: `pulse ${2 + Math.random() * 3}s ease-in-out infinite`,
                    }}
                />
            ))}

            <div className="relative z-10 max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <span className="text-5xl mb-4 block">🎬</span>
                    <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 text-white">
                        Late Night Talks &{' '}
                        <span style={{
                            background: 'linear-gradient(135deg, #818cf8, #c084fc)',
                            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
                        }}>Random Plans</span>
                    </h2>
                    <p className="font-body text-white/50 text-lg">The nights that defined us.</p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-6">
                    {hangoutCards.map((card, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: i * 0.15 }}
                            whileHover={{ y: -8, scale: 1.02 }}
                            className="rounded-2xl p-6 relative overflow-hidden cursor-default"
                            style={{
                                background: `linear-gradient(135deg, ${card.color}, rgba(0,0,0,0.4))`,
                                border: `1px solid ${card.glow}40`,
                                boxShadow: `0 0 30px ${card.glow}30, inset 0 1px 0 rgba(255,255,255,0.05)`,
                            }}
                        >
                            {/* Glow orb */}
                            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-30 pointer-events-none"
                                style={{ background: card.glow }} />

                            <div className="relative z-10">
                                <div className="text-4xl mb-4">{card.emoji}</div>
                                <h3 className="font-display text-xl font-bold text-white mb-2">{card.title}</h3>
                                <p className="font-cursive text-lg mb-3" style={{ color: card.glow === '#7c3aed' ? '#c4b5fd' : card.glow === '#4f46e5' ? '#a5b4fc' : '#fed7aa' }}>
                                    "{card.caption}"
                                </p>
                                <p className="font-body text-white/60 text-sm leading-relaxed">{card.desc}</p>
                            </div>

                            {/* Bottom glow line */}
                            <div className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
                                style={{ background: `linear-gradient(to right, transparent, ${card.glow}, transparent)` }} />
                        </motion.div>
                    ))}
                </div>

                {/* Mirror selfie photo */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: 0.4 }}
                    className="mt-12 flex justify-center"
                >
                    <div className="relative max-w-sm w-full rounded-2xl overflow-hidden group"
                        style={{
                            boxShadow: '0 0 40px rgba(124,58,237,0.4), 0 0 80px rgba(124,58,237,0.15)',
                            border: '1px solid rgba(124,58,237,0.4)',
                        }}>
                        <img src="/images/mirror_selfie.jpg" alt="Mirror selfie" className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            style={{ maxHeight: '480px', objectPosition: 'center top' }} />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                        <div className="absolute bottom-5 left-5 right-5">
                            <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl px-4 py-2.5">
                                <p className="font-cursive text-white text-base">“One look into your eyes, and my heart quietly melts.” ❤️</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
