import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Music, VolumeX } from 'lucide-react';

export default function GoodbyeSection({ audioRef, isPlaying, toggleMusic }) {
    const [hearts, setHearts] = useState([]);

    const addHeart = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const id = Date.now() + Math.random();
        setHearts((h) => [...h, { id, x, y }]);
        setTimeout(() => setHearts((h) => h.filter((hh) => hh.id !== id)), 1600);
    };

    return (
        <section
            id="goodbye"
            className="relative z-10 py-32 px-4 overflow-hidden cursor-pointer"
            onClick={addHeart}
        >
            {/* Background */}
            <div className="absolute inset-0" style={{
                background: 'linear-gradient(135deg, #fde8d8 0%, #ede0ff 45%, #ffd6de 75%, #d0e8ff 100%)'
            }} />

            {/* Blobs */}
            <div className="absolute top-10 left-10 w-40 h-40 rounded-full opacity-20 blur-3xl" style={{ background: '#f8a070' }} />
            <div className="absolute bottom-10 right-10 w-60 h-60 rounded-full opacity-20 blur-3xl" style={{ background: '#b890ff' }} />

            {/* Click hearts */}
            {hearts.map((h) => (
                <motion.div
                    key={h.id}
                    className="absolute pointer-events-none text-3xl z-20 select-none"
                    initial={{ x: h.x - 20, y: h.y - 20, opacity: 1, scale: 0.8 }}
                    animate={{ y: h.y - 130, opacity: 0, scale: 1.5 }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                >
                    ❤️
                </motion.div>
            ))}

            <div className="relative z-10 max-w-4xl mx-auto text-center">
                {/* Pulsing heart */}
                <motion.div
                    animate={{ scale: [1, 1.2, 1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    className="text-8xl mb-8 block"
                >
                    ❤️
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9 }}
                >
                    <h2 className="font-display text-4xl md:text-6xl font-bold mb-6 leading-tight"
                        style={{
                            background: 'linear-gradient(135deg, #f57a4a, #ff7fa0, #b890ff)',
                            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
                        }}>
                        Until We Meet Again, Bhai
                    </h2>

                    <p className="font-display text-xl md:text-2xl italic text-gray-600 mb-4 max-w-2xl mx-auto">
                        "Distance means so little when someone means so much."
                    </p>

                    <p className="font-body text-gray-400 mb-10 text-base">
                        Tap anywhere to send some love 💕
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <motion.button
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={(e) => e.stopPropagation()}
                            className="btn-primary flex items-center gap-2"
                        >
                            <Heart size={18} fill="white" />
                            See You Soon, Brother
                        </motion.button>

                        <motion.button
                            onClick={(e) => { e.stopPropagation(); toggleMusic(); }}
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.97 }}
                            className="flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-gray-700 bg-white/70 hover:bg-white border border-white/60 shadow-md transition-all duration-300 backdrop-blur-sm"
                        >
                            {isPlaying ? <VolumeX size={18} /> : <Music size={18} />}
                            {isPlaying ? 'Pause Music' : '♪ Play Music'}
                        </motion.button>
                    </div>
                </motion.div>

                {/* Floating sparkles */}
                {['✨', '🌟', '💫', '⭐', '🤝'].map((s, i) => (
                    <motion.div
                        key={i}
                        className="absolute text-2xl pointer-events-none select-none"
                        style={{ left: `${10 + i * 18}%`, top: `${20 + (i % 3) * 20}%` }}
                        animate={{ y: [0, -15, 0], opacity: [0.6, 1, 0.6], rotate: [0, 15, 0] }}
                        transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.5 }}
                    >
                        {s}
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
