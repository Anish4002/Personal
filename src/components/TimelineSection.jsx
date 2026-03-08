import React from 'react';
import { motion } from 'framer-motion';

const events = [
    {
        year: 'First Chapter',
        title: 'Trial Room Moments',
        desc: 'Swapping clothes, laughing together, and making a simple day memorable.',
        emoji: '🤝',
        color: '#f8a070',
        img: '/images/mirror_selfie.jpg',
    },
    {
        year: 'Growing Up',
        title: 'Locality Memories',
        desc: 'From nearby hangouts to endless laughter, our locality turned into a place full of memories.',
        emoji: '🥰',
        color: '#818cf8',
        img: '/images/sunglasses_selfie.jpg',
    },
    {
        year: 'Festivals',
        title: 'Pandal Hopping',
        desc: 'Walked kilometers under festival lights just for the experience. Durga Puja vibes hit different with this bro.',
        emoji: '🪔',
        color: '#f97316',
        img: '/images/festival_kurta.jpg',
    },
    {
        year: 'Birthdays',
        title: 'Cake & Chaos',
        desc: 'Birthday celebrations that always turned into something legendary. The cake on the face says it all.',
        emoji: '🎂',
        color: '#ff7fa0',
        img: '/images/birthday.jpg',
    },
    {
        year: '2025',
        title: 'New Chapter',
        desc: 'New city, new job — but the same brotherhood. Distance changes nothing for bonds like ours.',
        emoji: '✈️',
        color: '#34d399',
        img: '/images/night_festival.jpg',
    },
];

export default function TimelineSection() {
    return (
        <section id="timeline" className="relative z-10 py-24 px-4">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <span className="text-5xl mb-4 block">⏳</span>
                    <h2 className="section-title">Our Journey Together</h2>
                    <p className="font-body text-gray-500 text-lg">Every chapter — better than the last.</p>
                </motion.div>

                <div className="relative">
                    {/* Vertical line */}
                    <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-1 rounded-full timeline-line transform md:-translate-x-1/2" />

                    {events.map((ev, i) => {
                        const isLeft = i % 2 === 0;
                        return (
                            <motion.div
                                key={ev.year}
                                initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: '-60px' }}
                                transition={{ duration: 0.7, delay: i * 0.1 }}
                                className={`relative flex items-center mb-12 ${isLeft ? 'md:flex-row flex-row' : 'md:flex-row-reverse flex-row'}`}
                            >
                                {/* Dot */}
                                <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 -translate-x-1/2 z-10 w-5 h-5 rounded-full border-4 border-white shadow-lg"
                                    style={{ background: ev.color }} />

                                {/* Card */}
                                <div className={`ml-16 md:ml-0 md:w-[45%] ${isLeft ? 'md:mr-auto md:pr-10' : 'md:ml-auto md:pl-10'}`}>
                                    <div className="card-base p-5 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                                        <div className="flex items-start gap-4">
                                            <img src={ev.img} alt={ev.title}
                                                className="w-20 aspect-square object-cover rounded-xl flex-shrink-0"
                                                style={{ objectPosition: 'top' }} loading="lazy" />
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="text-lg">{ev.emoji}</span>
                                                    <span className="text-xs font-bold px-2.5 py-1 rounded-full text-white"
                                                        style={{ background: ev.color }}>{ev.year}</span>
                                                </div>
                                                <h3 className="font-display text-base font-semibold text-gray-800 mb-1">{ev.title}</h3>
                                                <p className="font-body text-sm text-gray-500 leading-relaxed">{ev.desc}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
