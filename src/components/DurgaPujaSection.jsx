import React, { useState } from 'react';
import { motion } from 'framer-motion';

const pujaPhotos = [
    {
        src: '/images/festival_kurta.jpg',
        caption: 'Two brothers, one vibe. Durga Puja drip on point. 🪔',
        label: 'Kurta & Sunglasses Season',
    },
    {
        src: '/images/night_festival.jpg',
        caption: 'Lights, music, crowds… and us making memories midnight.',
        label: 'Festival Night 🌙',
    },
    {
        src: '/images/durga_puja_collage.jpg',
        caption: 'Walking kilometers just to see the best pandals. Worth every step.',
        label: 'Pandal Hopping Adventures',
    },
];

function Modal({ photo, onClose }) {
    if (!photo) return null;
    return (
        <div className="modal-overlay fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4" onClick={onClose}>
            <div className="modal-content relative max-w-2xl w-full rounded-3xl overflow-hidden shadow-2xl" onClick={e => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/70 text-white rounded-full w-10 h-10 flex items-center justify-center text-xl transition-all">×</button>
                <img src={photo.src} alt={photo.label} className="w-full max-h-[65vh] object-cover" />
                <div className="p-5 bg-gradient-to-b from-gray-900 to-black">
                    <p className="font-cursive text-xl text-amber-300 mb-1">{photo.caption}</p>
                    <span className="text-xs text-white/50 font-body">{photo.label}</span>
                </div>
            </div>
        </div>
    );
}

export default function DurgaPujaSection() {
    const [selected, setSelected] = useState(null);

    return (
        <section id="durga-puja" className="relative z-10 py-24 px-4" style={{
            background: 'linear-gradient(135deg, #0a0015 0%, #1a0030 40%, #2a0800 80%, #0a0015 100%)'
        }}>
            {/* Glowing atmospheric orbs */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
                <div className="absolute top-10 left-10 w-72 h-72 rounded-full blur-3xl opacity-20" style={{ background: '#ff6b00' }} />
                <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full blur-3xl opacity-15" style={{ background: '#7c3aed' }} />
                <div className="absolute top-1/2 left-1/2 w-96 h-96 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl opacity-10" style={{ background: '#dc2626' }} />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <span className="text-5xl mb-4 block">🪔</span>
                    <h2 className="font-display text-4xl md:text-5xl font-bold mb-4" style={{
                        background: 'linear-gradient(135deg, #fbbf24, #f97316, #dc2626)',
                        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
                    }}>
                        Pandal Hopping Adventures
                    </h2>
                    <p className="font-body text-white/60 text-lg max-w-xl mx-auto">
                        Durga Puja nights that felt like they would never end.
                    </p>
                </motion.div>

                {/* Gallery grid */}
                <div className="grid md:grid-cols-3 gap-6 items-center">
                    {pujaPhotos.map((photo, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: i * 0.15 }}
                            className="photo-card cursor-pointer group"
                            onClick={() => setSelected(photo)}
                            style={{
                                borderRadius: '20px',
                                overflow: 'hidden',
                                border: '2px solid transparent',
                                boxShadow: '0 0 20px rgba(251,191,36,0.3), 0 0 40px rgba(249,115,22,0.15)',
                                backgroundImage: 'linear-gradient(#0a0015, #0a0015), linear-gradient(135deg, #fbbf24, #f97316, #dc2626, #7c3aed)',
                                backgroundOrigin: 'border-box',
                                backgroundClip: 'padding-box, border-box',
                            }}
                        >
                            <div className={`relative overflow-hidden ${i === 0 ? 'aspect-[4/5]' : i === 1 ? 'aspect-[3/4]' : 'aspect-[4/5]'}`}>
                                <img
                                    src={photo.src}
                                    alt={photo.label}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    style={{ objectPosition: 'center top' }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                                {/* Puja lights shimmer */}
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-300"
                                    style={{ background: 'linear-gradient(45deg, #fbbf24, #f97316, transparent)' }} />
                                <div className="absolute bottom-4 left-4 right-4">
                                    <span className="inline-block px-3 py-1 rounded-full text-xs font-medium text-white border border-amber-400/50 mb-2"
                                        style={{ background: 'rgba(251,191,36,0.15)', backdropFilter: 'blur(8px)' }}>
                                        🏮 {photo.label}
                                    </span>
                                    <p className="font-cursive text-white/90 text-sm leading-snug opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        {photo.caption}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Quote strip */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="mt-12 text-center"
                >
                    <p className="font-display text-xl italic" style={{ color: '#fbbf24' }}>
                        "Some festivals are about gods. Ours was about brotherhood."
                    </p>
                </motion.div>
            </div>

            <Modal photo={selected} onClose={() => setSelected(null)} />
        </section>
    );
}
