import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    size: Math.random() * 14 + 8,
    left: Math.random() * 100,
    duration: Math.random() * 12 + 10,
    delay: Math.random() * 15,
    emoji: ['💕', '💖', '✨', '🌸', '💫', '🌟', '💝', '🦋'][Math.floor(Math.random() * 8)],
}));

export default function FloatingParticles() {
    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {PARTICLES.map((p) => (
                <div
                    key={p.id}
                    className="particle absolute text-center select-none"
                    style={{
                        left: `${p.left}%`,
                        fontSize: `${p.size}px`,
                        animationDuration: `${p.duration}s`,
                        animationDelay: `${p.delay}s`,
                    }}
                >
                    {p.emoji}
                </div>
            ))}
        </div>
    );
}
