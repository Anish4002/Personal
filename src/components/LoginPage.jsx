import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoginPage({ onLogin }) {
    const [password, setPassword] = useState('');
    const [error, setError] = useState(false);
    const [isUnlocked, setIsUnlocked] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (password === 'Love' || password === 'love') {
            setIsUnlocked(true);
            setTimeout(() => {
                onLogin();
            }, 2800);
        } else {
            setError(true);
            setTimeout(() => setError(false), 2000);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center font-body overflow-hidden"
            style={{
                background: 'linear-gradient(135deg, #1f0b24, #4a154b, #2a0845)'
            }}>

            {/* Background Animated Elements */}
            <div className="absolute inset-0 pointer-events-none">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute top-[10%] left-[10%] w-96 h-96 bg-pink-600/30 rounded-full blur-[120px]"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                    className="absolute bottom-[10%] right-[10%] w-96 h-96 bg-rose-500/30 rounded-full blur-[120px]"
                />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="relative z-10 w-full max-w-md p-8 sm:p-10 mx-4 rounded-[2.5rem] shadow-[0_0_50px_rgba(0,0,0,0.5)] backdrop-blur-xl border border-white/10"
                style={{
                    background: 'rgba(255, 255, 255, 0.05)'
                }}
            >
                <AnimatePresence mode="wait">
                    {!isUnlocked ? (
                        <motion.div
                            key="login-form"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
                            transition={{ duration: 0.4 }}
                        >
                            <div className="text-center mb-10">
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
                                    className="w-20 h-20 mx-auto bg-gradient-to-tr from-pink-500 to-rose-400 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-pink-500/30"
                                >
                                    <span className="text-4xl">💌</span>
                                </motion.div>

                                <motion.h1
                                    initial={{ y: 10, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.5 }}
                                    className="font-display text-4xl font-bold text-white mb-3 tracking-tight"
                                >
                                    Private Space
                                </motion.h1>
                                <motion.p
                                    initial={{ y: 10, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.6 }}
                                    className="text-white/60 font-body text-base"
                                >
                                    Only those with the secret key may enter.
                                </motion.p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <motion.div
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.7 }}
                                >
                                    <div className="relative">
                                        <input
                                            type="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="Enter password..."
                                            className={`w-full bg-black/20 border ${error ? 'border-red-500 focus:border-red-500' : 'border-white/10 focus:border-pink-400'} rounded-2xl px-6 py-4 text-white placeholder-white/40 outline-none transition-all duration-300 focus:bg-black/30`}
                                        />
                                        <AnimatePresence>
                                            {error && (
                                                <motion.p
                                                    initial={{ opacity: 0, y: -10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: -10 }}
                                                    className="absolute -bottom-7 left-2 text-red-400 text-sm font-medium"
                                                >
                                                    babu try again 🥹
                                                </motion.p>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </motion.div>

                                <motion.div
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.8 }}
                                    className="pt-4"
                                >
                                    <button
                                        type="submit"
                                        className="w-full relative group overflow-hidden rounded-2xl p-[1px] shadow-xl"
                                    >
                                        <span className="absolute inset-0 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
                                        <div className="relative bg-black/40 backdrop-blur-sm px-6 py-4 rounded-[15px] transition-all duration-300 group-hover:bg-transparent flex items-center justify-center gap-2">
                                            <span className="text-white font-bold text-lg tracking-wide">Unlock</span>
                                            <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">✨</span>
                                        </div>
                                    </button>
                                </motion.div>
                            </form>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="unlocked-message"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ type: 'spring', bounce: 0.5, duration: 0.8 }}
                            className="text-center py-12"
                        >
                            <motion.div
                                animate={{
                                    scale: [1, 1.2, 1],
                                }}
                                transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
                                className="text-7xl mb-6"
                            >
                                ❤️
                            </motion.div>
                            <h2 className="font-display text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-rose-200 mb-4">
                                You unlocked my heart
                            </h2>
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5, duration: 1 }}
                                className="text-white/80 font-cursive text-2xl"
                            >
                                Welcome in... ✨
                            </motion.p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
}
