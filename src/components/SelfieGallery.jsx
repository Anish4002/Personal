import React, { useState } from 'react';
import { motion } from 'framer-motion';

const selfies = [
    {
        src: '/images/sunglasses_selfie.jpg',
        caption: 'Two idiots with unlimited memories. 😎',
        label: 'The Iconic Pic',
        height: 'tall',
    },
    {
        src: '/images/mirror_selfie.jpg',
        caption: 'The selfie collection that tells our story. 📸',
        label: 'Mall Mirror',
        height: 'short',
    },
    {
        src: '/images/fair_selfie.jpg',
        caption: 'Same vibe, different venue. Always the main characters. 👑',
        label: 'Night Fair Vibes',
        height: 'short',
    },
    {
        src: '/images/night_festival.jpg',
        caption: 'Every photo = a memory unlocked. 🔑',
        label: 'Festival Night',
        height: 'tall',
    },
    {
        src: '/images/festival_kurta.jpg',
        caption: 'When we actually dressed up nicely for once. 🧡',
        label: 'Durga Puja Drip',
        height: 'medium',
    },
];

function Modal({ photo, onClose }) {
    if (!photo) return null;
    return (
        <div className="modal-overlay fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4" onClick={onClose}>
            <div className="modal-content relative max-w-xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl" onClick={e => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-4 right-4 z-10 bg-white/80 hover:bg-white rounded-full w-9 h-9 flex items-center justify-center text-gray-700 shadow transition-all">×</button>
                <img src={photo.src} alt={photo.label} className="w-full max-h-[55vh] object-cover" style={{ objectPosition: 'center top' }} />
                <div className="p-5 bg-gradient-to-b from-white to-peach-50">
                    <p className="font-cursive text-xl text-gray-700 mb-1">{photo.caption}</p>
                    <span className="text-xs text-gray-400 font-body">📸 {photo.label}</span>
                </div>
            </div>
        </div>
    );
}

export default function SelfieGallery() {
    const [selected, setSelected] = useState(null);
    const col1 = selfies.filter((_, i) => i % 2 === 0);
    const col2 = selfies.filter((_, i) => i % 2 === 1);

    const cardVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
    };

    const PhotoCard = ({ photo }) => (
        <motion.div
            variants={cardVariants}
            className="photo-card mb-4 group cursor-pointer"
            onClick={() => setSelected(photo)}
        >
            <img
                src={photo.src}
                alt={photo.label}
                className="w-full object-cover rounded-2xl"
                style={{ objectPosition: 'center top' }}
                loading="lazy"
            />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <p className="text-white font-cursive text-sm leading-snug">{photo.caption}</p>
                <p className="text-white/60 text-xs mt-0.5 font-body">{photo.label}</p>
            </div>
        </motion.div>
    );

    return (
        <section id="selfies" className="relative z-10 py-24 px-4 md:px-8 max-w-6xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
            >
                <span className="text-5xl mb-4 block">📸</span>
                <h2 className="section-title">Our Selfie Wall</h2>
                <p className="font-body text-gray-500 text-lg max-w-xl mx-auto">
                    Every frame — a memory. Every click — a story.
                </p>
            </motion.div>

            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
                transition={{ staggerChildren: 0.1 }}
                className="grid grid-cols-2 md:grid-cols-2 gap-4"
            >
                <div className="flex flex-col">{col1.map((p) => <PhotoCard key={p.src} photo={p} />)}</div>
                <div className="flex flex-col mt-8">{col2.map((p) => <PhotoCard key={p.src} photo={p} />)}</div>
            </motion.div>

            <Modal photo={selected} onClose={() => setSelected(null)} />
        </section>
    );
}
