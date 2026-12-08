import React, { useState, useCallback } from 'react';
import { Menu, X } from 'lucide-react';
import { Routes, Route, Link } from 'react-router-dom';
import Community from './Community';

const videoData = [
  {
    src: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_081127_0992a171-d3c6-4978-8213-0ec5df8b6d63.mp4',
    label: 'Golden Hour',
  },
  {
    src: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_092026_dd05b805-ea0f-40b2-8c52-332b88502592.mp4',
    label: 'Still Water',
  },
  {
    src: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_081042_df7202bf-bd80-4b2b-bbc6-1f09ba2870e9.mp4',
    label: 'Deep Woods',
  },
  {
    src: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_080959_4cac5234-3573-464e-a5b7-76b94b8a7d61.mp4',
    label: 'Quiet Dawn',
  },
];

const navLinks = [
  { name: 'How It Works', path: '#' },
  { name: 'Features', path: '#' },
  { name: 'Pricing', path: '#' },
  { name: 'Community', path: '/community' },
];
const stats = ['60+ Deep Sessions', '12,000+ Creators', '4.8 User Satisfaction', 'Intentional-First Design'];

function HomePage() {
  const [activeVideo, setActiveVideo] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [email, setEmail] = useState('');

  const isDeepWoods = activeVideo === 2;
  const contentColor = isDeepWoods ? '#182C41' : '#ffffff';

  const handleVideoClick = useCallback((idx: number) => {
    if (isTransitioning || idx === activeVideo) return;
    setIsTransitioning(true);
    setActiveVideo(idx);
    setTimeout(() => setIsTransitioning(false), 1000);
  }, [activeVideo, isTransitioning]);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black">
      {videoData.map((video, idx) => (
        <video
          key={idx}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-[1000ms] ease-in-out"
          style={{ opacity: idx === activeVideo ? 1 : 0 }}
        >
          <source src={video.src} type="video/mp4" />
        </video>
      ))}

      <div
        className="absolute inset-0 z-10"
        style={{
          transform: 'scale(1.03)',
          animation: 'trainBob 3s ease-in-out infinite',
        }}
      >
        <img
          src="https://soft-zoom-63098134.figma.site/_assets/v11/0b4a435b2df2747593c43d7a1c9b4578f7d8d90c.png"
          alt="atmospheric overlay"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-20 flex flex-col h-full px-6 sm:px-10 md:px-16 py-6 sm:py-8">
        <nav className="flex items-center justify-between">
          <span
            className="text-xl sm:text-2xl italic"
            style={{ fontFamily: "'Instrument Serif', serif", color: '#fff' }}
          >
            hhhh
          </span>

          <div className="hidden md:flex items-center gap-6">
            <div className="liquid-glass rounded-full px-5 py-2 flex items-center gap-5">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-white/90 hover:text-white text-sm transition-colors"
                  style={{ fontFamily: 'system-ui, sans-serif' }}
                >
                  {link.name}
                </Link>
              ))}
              <button
                className="bg-white text-black rounded-full px-4 py-1.5 text-sm font-medium"
                style={{ fontFamily: 'system-ui, sans-serif' }}
              >
                Get Started
              </button>
            </div>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden liquid-glass p-3 rounded-full"
            aria-label="Toggle menu"
          >
            <div className="relative w-5 h-5">
              <Menu
                className={`absolute inset-0 transition-all duration-300 ${
                  mobileMenuOpen ? 'rotate-90 scale-75 opacity-0' : 'rotate-0 scale-100 opacity-100'
                }`}
                color="#fff"
              />
              <X
                className={`absolute inset-0 transition-all duration-300 ${
                  mobileMenuOpen ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-75 opacity-0'
                }`}
                color="#fff"
              />
            </div>
          </button>
        </nav>

        <div
          className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center transition-opacity duration-500 ${
            mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
          style={{ transitionTimingFunction: 'cubic-bezier(0.4,0,0.2,1)' }}
          onClick={() => setMobileMenuOpen(false)}
        >
          <div className="flex flex-col items-center gap-6" onClick={(e) => e.stopPropagation()}>
            {navLinks.map((link, i) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-white text-3xl transition-all duration-500 ${
                  mobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
                style={{
                  fontFamily: 'system-ui, sans-serif',
                  transitionDelay: `${100 + i * 50}ms`,
                  transitionTimingFunction: 'cubic-bezier(0.4,0,0.2,1)',
                }}
              >
                {link.name}
              </Link>
            ))}
            <button
              onClick={() => setMobileMenuOpen(false)}
              className={`mt-4 bg-white text-black rounded-full px-6 py-2 text-base font-medium transition-all duration-500 ${
                mobileMenuOpen ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
              }`}
              style={{
                fontFamily: 'system-ui, sans-serif',
                transitionDelay: '300ms',
                transitionTimingFunction: 'cubic-bezier(0.4,0,0.2,1)',
              }}
            >
              Get Started
            </button>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <span
            className="liquid-glass rounded-full px-4 py-2 text-sm mb-6 transition-colors duration-[700ms]"
            style={{ color: contentColor, fontFamily: 'system-ui, sans-serif' }}
          >
            Over 10,000 minds already finding their clarity
          </span>

          <h1
            className="text-4xl sm:text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.1] max-w-4xl transition-colors duration-[700ms]"
            style={{ fontFamily: "'Instrument Serif', serif", color: contentColor }}
          >
            CREATE A NEW
            <br />
            LIFE!!!
          </h1>

          <p
            className="mt-5 max-w-xl leading-relaxed transition-colors duration-[700ms]"
            style={{ color: contentColor, fontFamily: 'system-ui, sans-serif' }}
          >
            Rise above the chaos of pings, infinite scrolling, and relentless demands. Discover how to protect your presence and create with intention.
          </p>

          <div className="liquid-glass rounded-full mt-8 flex items-center overflow-hidden w-full max-w-[320px] sm:max-w-sm">
            <input
              type="email"
              placeholder="Your Best Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-transparent px-4 py-3 outline-none placeholder:text-white/60"
              style={{ color: contentColor, fontFamily: 'system-ui, sans-serif' }}
            />
            <button
              className="bg-white text-black px-4 py-3 text-sm font-medium whitespace-nowrap"
              style={{ fontFamily: 'system-ui, sans-serif' }}
            >
              Get Early Access
            </button>
          </div>

          <div className="flex gap-4 mt-10">
            {videoData.map((video, idx) => (
              <button
                key={idx}
                onClick={() => handleVideoClick(idx)}
                className={`pb-1 border-b transition-all duration-[700ms] ${
                  activeVideo === idx ? 'opacity-100 border-current' : 'opacity-50 border-transparent hover:opacity-80'
                }`}
                style={{ color: contentColor, fontFamily: 'system-ui, sans-serif' }}
              >
                {video.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-white/70 text-xs sm:text-sm" style={{ fontFamily: 'system-ui, sans-serif' }}>
          {stats.map((stat, idx) => (
            <React.Fragment key={stat}>
              <span>{stat}</span>
              {idx < stats.length - 1 && <span className="hidden sm:inline">|</span>}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/community" element={<Community />} />
    </Routes>
  );
}
