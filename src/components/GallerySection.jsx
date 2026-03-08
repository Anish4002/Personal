import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const memoryImages = [
    {
        id: 1,
        src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&h=500&fit=crop',
        caption: 'That day we laughed so hard we couldn\'t breathe 😂',
        date: 'Summer 2022',
        alt: 'Friends laughing together',
    },
    {
        id: 2,
        src: 'https://images.unsplash.com/photo-1516585427167-9f4af9627e6c?w=400&h=300&fit=crop',
        caption: 'Our favourite coffee spot — every single weekend ☕',
        date: 'Winter 2022',
        alt: 'Coffee and friendship',
    },
    {
        id: 3,
        src: 'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=400&h=500&fit=crop',
        caption: 'That road trip we almost got lost on! 🚗',
        date: 'Spring 2023',
        alt: 'Road trip adventure',
    },
    {
        id: 4,
        src: 'https://images.unsplash.com/photo-1547579888-2b27c0853ec3?w=400&h=350&fit=crop',
        caption: 'Late-night talks that lasted until sunrise 🌅',
        date: 'Autumn 2023',
        alt: 'Late night talks',
    },
    {
        id: 5,
        src: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=400&h=450&fit=crop',
        caption: 'Birthday surprises that made us both cry 🎂',
        date: 'March 2024',
        alt: 'Birthday celebration',
    },
    {
        id: 6,
        src: 'https://images.unsplash.com/photo-1490394765-c4bef84f2c48?w=400&h=350&fit=crop',
        caption: 'Sunsets that reminded us how beautiful life is 🌇',
        date: 'August 2024',
        alt: 'Beautiful sunset together',
    },
    {
        id: 7,
        src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=500&fit=crop',
        caption: 'Study sessions that turned into gossip sessions 📚',
        date: 'Exam Season 2022',
        alt: 'Studying together',
    },
    {
        id: 8,
        src: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=400&h=300&fit=crop',
        caption: 'The best concert of our lives! 🎵',
        date: 'July 2024',
        alt: 'Concert night',
    },
    {
        id: 9,
        src: 'https://images.unsplash.com/photo-1533227268428-f9ed0900fb3b?w=400&h=400&fit=crop',
        caption: 'Our peaceful hiking escape from city madness 🏔️',
        date: 'October 2023',
        alt: 'Hiking together',
    },
];

function Modal({ photo, onClose }) {
    if (!photo) return null;
    return (
        <div
            className="modal-overlay fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            onClick={onClose}
        >
            <div
                className="modal-content relative max-w-2xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 bg-white/80 hover:bg-white rounded-full w-10 h-10 flex items-center justify-center text-xl text-gray-600 shadow-md transition-all duration-200 hover:scale-110"
                >
                    ×
                </button>
                <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full max-h-[60vh] object-cover"
                />
                <div className="p-6 bg-gradient-to-b from-white to-peach-50">
                    <p className="font-cursive text-xl text-gray-700 mb-2">{photo.caption}</p>
                    <span className="inline-block px-3 py-1 rounded-full text-sm font-medium"
                        style={{ background: 'linear-gradient(135deg, #fde8d8, #ede0ff)', color: '#b890ff' }}>
                        📅 {photo.date}
                    </span>
                </div>
            </div>
        </div>
    );
}

export default function GallerySection() {
    const [selected, setSelected] = React.useState(null);

    const col1 = memoryImages.filter((_, i) => i % 3 === 0);
    const col2 = memoryImages.filter((_, i) => i % 3 === 1);
    const col3 = memoryImages.filter((_, i) => i % 3 === 2);

    const containerVariants = {
        hidden: {},
        visible: { transition: { staggerChildren: 0.1 } },
    };
    const cardVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
    };

    const PhotoCard = ({ photo }) => (
        <motion.div
            variants={cardVariants}
            className="photo-card mb-4 group"
            onClick={() => setSelected(photo)}
        >
            <img
                src={photo.src}
                alt={photo.alt}
                className="w-full object-cover rounded-2xl"
                loading="lazy"
            />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <p className="text-white font-cursive text-sm leading-snug">{photo.caption}</p>
                <p className="text-white/70 text-xs mt-1">{photo.date}</p>
            </div>
        </motion.div>
    );

    return (
        <section id="gallery" className="relative z-10 py-24 px-4 md:px-8 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
            >
                <span className="text-4xl mb-4 block">📸</span>
                <h2 className="section-title">Our Favourite Memories</h2>
                <p className="font-body text-gray-500 text-lg max-w-xl mx-auto">
                    Every photo holds a thousand words and a million feelings.
                </p>
            </motion.div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                className="grid grid-cols-2 md:grid-cols-3 gap-4"
            >
                <div className="flex flex-col">{col1.map((p) => <PhotoCard key={p.id} photo={p} />)}</div>
                <div className="flex flex-col mt-8">{col2.map((p) => <PhotoCard key={p.id} photo={p} />)}</div>
                <div className="flex flex-col hidden md:flex">{col3.map((p) => <PhotoCard key={p.id} photo={p} />)}</div>
            </motion.div>

            <Modal photo={selected} onClose={() => setSelected(null)} />
        </section>
    );
}
