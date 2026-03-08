import React from 'react';
import { motion } from 'framer-motion';

export default function BirthdaySection() {
    return (
        <section id="birthday" className="relative z-10 py-24 px-4">
            <div className="max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <span className="text-5xl mb-4 block">🎂</span>
                    <h2 className="section-title">Birthday Chaos</h2>
                    <p className="font-body text-gray-500 text-lg max-w-xl mx-auto">
                        The best birthdays are always the messiest ones.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-10 items-center">
                    {/* Photo card */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9 }}
                        className="photo-card relative group"
                        style={{ borderRadius: '24px', overflow: 'hidden' }}
                    >
                        <img
                            src="/images/birthday.jpg"
                            alt="Birthday celebration with cake"
                            className="w-full object-cover"
                            style={{ maxHeight: '520px', objectPosition: 'center top' }}
                        />
                        {/* Gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                        {/* Caption badge */}
                        <div className="absolute bottom-5 left-5 right-5">
                            <div className="backdrop-blur-md bg-white/15 border border-white/25 rounded-2xl px-4 py-3">
                                <p className="font-cursive text-white text-lg leading-snug">
                                    "That birthday where the cake ended up more on the face than on the plate." 😂
                                </p>
                            </div>
                        </div>
                        {/* Decorative badge */}
                        <div className="absolute top-4 left-4 text-3xl animate-bounce">🎉</div>
                    </motion.div>

                    {/* Text content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: 0.15 }}
                    >
                        <div className="card-base p-8" style={{
                            background: 'linear-gradient(135deg, rgba(255,255,255,0.85), rgba(253,232,216,0.5))'
                        }}>
                            <div className="text-4xl mb-5">🎊</div>
                            <h3 className="font-display text-3xl font-bold text-gray-800 mb-4">
                                Many Birthdays, One Friendship
                            </h3>
                            <p className="font-body text-gray-600 leading-8 mb-6">
                                Every year your birthday became one of my favorite memories. Three years ago, I surprised you at my house.
                                I acted like we were just hanging out, joking and pretending we had other plans, but the real plan was waiting
                                inside — a cake, laughter, and the moment we celebrated you together. The prank, the surprise, and the happiness
                                on your face made that day unforgettable.
                            </p>
                            <p className="font-body text-gray-500 leading-7 mb-6">
                                The next year we celebrated at one of our favorite places, beside the railway track road where we always go to
                                relax and talk about life. Under the open sky, with trains passing and the quiet evening around us, we cut the
                                cake again and turned that simple moment into another beautiful memory.
                            </p>
                            <p className="font-body text-gray-500 leading-7">
                                Last year was different. It was raining heavily and I couldn't be there with you physically. But even distance
                                couldn't stop the tradition. I ordered a cake for you and wrote the name I always call you — "Babu". Through a
                                video call, I watched you cut the cake, and even though we were miles apart, it still felt like we were celebrating
                                together.
                            </p>

                            <div className="mt-8 flex gap-3">
                                {['🎂', '🎊', '😂', '💫', '❤️'].map((e, i) => (
                                    <motion.span
                                        key={i}
                                        animate={{ y: [0, -8, 0] }}
                                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                                        className="text-2xl"
                                    >
                                        {e}
                                    </motion.span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
