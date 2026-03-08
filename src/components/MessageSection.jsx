import React from 'react';
import { motion } from 'framer-motion';

export default function MessageSection() {
    return (
        <section id="message" className="relative z-10 py-24 px-4">
            <div className="max-w-3xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-12"
                >
                    <span className="text-5xl mb-4 block">💬</span>
                    <h2 className="section-title">A Message For You</h2>
                    <p className="font-body text-gray-500 text-lg">Some words need to be said. Here are mine.</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    className="relative"
                >
                    {/* Shadow layers */}
                    <div className="absolute inset-0 rounded-3xl translate-x-2 translate-y-2 -z-10" style={{ background: '#fde8d8' }} />
                    <div className="absolute inset-0 rounded-3xl translate-x-1 translate-y-1 -z-10" style={{ background: '#ede0ff' }} />

                    <div className="relative bg-white/90 backdrop-blur rounded-3xl p-10 md:p-14 shadow-2xl border border-white/60"
                        style={{
                            backgroundImage: `repeating-linear-gradient(transparent, transparent 31px, rgba(184,144,255,0.12) 31px, rgba(184,144,255,0.12) 32px)`
                        }}
                    >
                        {/* Stamp emoji */}
                        <div className="absolute top-6 right-8 text-5xl opacity-30 rotate-12 select-none">🤝</div>

                        <div className="font-cursive text-peach-400 text-lg mb-6">March 2025</div>
                        <p className="font-cursive text-2xl text-gray-700 mb-6 leading-relaxed">Bro,</p>

                        <div className="font-body text-gray-600 leading-8 space-y-5 text-[16.5px]">
                            <p>
                                Life is taking you to a new city and a new journey. And honestly, I couldn't be more proud of you — even if I'll never say it directly to your face, because that's not really our style.
                            </p>
                            <p>
                                But I need you to know this: from the pandal hopping nights to the birthday cake on your face, from random midnight plans to the festival photos where we actually dressed well for once — every single one of those moments is something I will carry with me.
                            </p>
                            <p>
                                No matter how far you go, our friendship stays the same. New city, same bhai. New chapter, same brotherhood. The distance changes nothing.
                            </p>
                            <p>
                                Go conquer the new place. Show them what you're made of. And whenever it gets heavy — remember there's someone back here who's got your back, always.
                            </p>
                            <p>
                                Miss you already, you idiot. 😂
                            </p>
                        </div>

                        <div className="mt-10 pt-6 border-t border-lavender-100">
                            <p className="font-cursive text-2xl text-peach-400 mb-1">Your brother from another mother,</p>
                            <p className="font-cursive text-3xl font-bold"
                                style={{
                                    background: 'linear-gradient(135deg, #f8a070, #b890ff)',
                                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
                                }}>
                                Always 🤝❤️
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
