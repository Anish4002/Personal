import React, { useState, useRef } from 'react';
import FloatingParticles from './components/FloatingParticles';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import BirthdaySection from './components/BirthdaySection';
import DurgaPujaSection from './components/DurgaPujaSection';
import LateNightSection from './components/LateNightSection';
import SelfieGallery from './components/SelfieGallery';
import TimelineSection from './components/TimelineSection';
import MessageSection from './components/MessageSection';
import GoodbyeSection from './components/GoodbyeSection';
import LoginPage from './components/LoginPage';

const MUSIC_URL = '/audio/tainu_khabar_nehi.webm';

const Divider = ({ children }) => (
  <div className="relative z-10 py-5 text-center text-2xl select-none">{children}</div>
);

export default function App() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) { audioRef.current.pause(); }
    else { audioRef.current.play().catch(() => { }); }
    setIsPlaying(p => !p);
  };

  if (!isAuthenticated) {
    return <LoginPage onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="relative min-h-screen font-body">
      <audio ref={audioRef} loop src={MUSIC_URL} />
      <FloatingParticles />
      <Navbar />

      <main>
        <HeroSection />
        <BirthdaySection />
        <Divider>✨ 🎂 ✨</Divider>
        <DurgaPujaSection />
        <Divider>🪔 🌙 🪔</Divider>
        <LateNightSection />
        <Divider>🎬 💫 🎬</Divider>
        <SelfieGallery />
        <Divider>📸 🤝 📸</Divider>
        <TimelineSection />
        <Divider>💌 ❤️ 💌</Divider>
        <MessageSection />
        <GoodbyeSection audioRef={audioRef} isPlaying={isPlaying} toggleMusic={toggleMusic} />
      </main>

      <footer className="relative z-10 py-8 text-center"
        style={{ background: 'linear-gradient(135deg, #fde8d8, #ede0ff)' }}>
        <p className="font-cursive text-xl mb-1"
          style={{
            background: 'linear-gradient(135deg, #f57a4a, #b890ff)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
          }}>
          Love you forever, no matter the distance 🤝❤️
        </p>
        <p className="font-body text-sm text-gray-400 mt-1">Made with love, for my bro 🌟</p>
      </footer>
    </div>
  );
}
