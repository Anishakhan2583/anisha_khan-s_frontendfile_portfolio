import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useRef } from 'react';
import ScrollToPlugin from 'gsap/ScrollToPlugin';
import Glassbound from '../component/Glassbound';

gsap.registerPlugin(ScrollToPlugin);

function HeroText() {
  const container = useRef();
  const dot = useRef();

  useGSAP(() => {
    const tl = gsap.timeline();

    // Step 1: Left text aur Right card smoothly aayenge
    tl.from('.hero-text', {
      opacity: 0,
      y: 40,
      duration: 0.9,
      delay: 0.2,
      ease: 'power3.out',
    })
    .from('.hero-card', {
      opacity: 0,
      y: 40,
      duration: 0.9,
      ease: 'power3.out',
    }, '<0.15')

    // Naam ka color red + glow hoga
    .to('.hero-name', { 
      color: '#ff1e56', 
      textShadow: '0 0 25px rgba(255, 30, 86, 0.45)',
      duration: 0.6
    })

    // Step 2: 'i' ka dot neeche gir kar bounce karega
    .to(dot.current, {
      y: 28,
      duration: 1.2,
      ease: 'bounce.out',
    }, '+=0.1')

    // Step 3: Dot roll hota hua right side ja kar gayab hoga
    .to(dot.current, {
      x: 140,
      rotation: 720,
      duration: 1.1,
      opacity: 0,
      ease: 'power2.in',
    }, '-=0.1');

    // Bottom Scroll Indicator animation
    gsap.to('.scroll-indicator', {
      y: 8,
      duration: 1.2,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
    });

  }, { scope: container });

  const handleScrollToWork = () => {
    gsap.to(window, { duration: 1, scrollTo: '#Work', ease: 'power2.inOut' });
  };

  return (
    <section
      id="Home"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: 'calc(100dvh - 70px)',
        overflow: 'hidden',
        backgroundColor: '#111',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      {/* Background: Full Responsive Glassbound */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
        }}
      >
        <Glassbound style={{ width: '100%', height: '100%' }} />
      </div>

      {/* Foreground Responsive Container */}
      <div
        ref={container}
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          maxWidth: '1300px',
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap', // Mobile par khud ek ke neeche ek aa jayega
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 'clamp(24px, 5vw, 50px)',
          fontFamily: 'sans-serif',
          boxSizing: 'border-box',
          padding: 'clamp(30px, 6vw, 60px) 6%',
          pointerEvents: 'none',
        }}
      >
        {/* Left Side: Horizontal Name + Tagline */}
        <div
          className="hero-text"
          style={{
            flex: '1 1 320px',
            color: '#ffffff',
          }}
        >
          <p
            style={{
              fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              color: '#94a3b8',
              margin: '0 0 8px 0',
              fontWeight: '600',
            }}
          >
            Hello, I&apos;m
          </p>

          <h1
            className="hero-name"
            style={{
              fontSize: 'clamp(2.6rem, 6vw, 5rem)', // Mobile se Desktop tak responsive
              fontWeight: '800',
              lineHeight: 1.05,
              margin: '0 0 16px 0',
              letterSpacing: '1px',
              color: '#ffffff',
            }}
          >
            AN
            <span style={{ position: 'relative', display: 'inline-block' }}>
              ı
              <span
                ref={dot}
                style={{
                  position: 'absolute',
                  top: '0.08em',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '0.2em',
                  height: '0.2em',
                  backgroundColor: '#ffff',
                  borderRadius: '50%',
                }}
              />
            </span>
            SHA
            <br />
            KHAN
          </h1>

          <p
            style={{
              fontSize: 'clamp(1rem, 1.6vw, 1.2rem)',
              color: '#cbd5e1',
              maxWidth: '460px',
              lineHeight: 1.6,
              margin: 0,
            }}
          >
            Turning complex ideas into smooth, interactive, and visually memorable digital experiences.
          </p>
        </div>

        {/* Right Side: Glassmorphism Card with Interesting Highlights */}
        <div
          className="hero-card"
          style={{
            flex: '1 1 320px',
            maxWidth: '460px',
            pointerEvents: 'auto',
            padding: 'clamp(22px, 4vw, 32px)',
            borderRadius: '22px',
            backgroundColor: 'rgba(18, 18, 24, 0.6)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            boxShadow: '0 20px 45px rgba(0, 0, 0, 0.45)',
            color: '#ffffff',
          }}
        >
          {/* Role Badge */}
          <span
            style={{
              display: 'inline-block',
              padding: '6px 14px',
              borderRadius: '999px',
              fontSize: '0.78rem',
              fontWeight: '600',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              backgroundColor: 'rgba(255, 0, 85, 0.18)',
              color: '#ff4d88',
              border: '1px solid rgba(255, 0, 85, 0.4)',
              marginBottom: '14px',
            }}
          >
            Creative Developer
          </span>

          {/* Main Bio Paragraph */}
          <p
            style={{
              fontSize: '0.96rem',
              color: '#e2e8f0',
              lineHeight: 1.65,
              margin: '0 0 18px 0',
            }}
          >
            I love crafting modern web interfaces where clean code meets bold motion, 3D visuals, and pixel-perfect design.
          </p>

          {/* Interesting Facts / Highlights After Paragraph */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              marginBottom: '22px',
              paddingTop: '14px',
              borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.88rem', color: '#cbd5e1' }}>
              <span style={{ color: '#ff0055', fontWeight: 'bold' }}>✦</span>
              <span><strong>Interactive UI:</strong> React, GSAP &amp; 3D Web Animations</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.88rem', color: '#cbd5e1' }}>
              <span style={{ color: '#ff0055', fontWeight: 'bold' }}>✦</span>
              <span><strong>Design Obsessed:</strong> Smooth micro-interactions &amp; dark UI</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.88rem', color: '#cbd5e1' }}>
              <span style={{ color: '#ff0055', fontWeight: 'bold' }}>✦</span>
              <span><strong>Currently:</strong> Open for exciting freelance &amp; creative projects</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button
              onClick={handleScrollToWork}
              style={{
                padding: '12px 24px',
                borderRadius: '999px',
                border: 'none',
                backgroundColor: '#ff0055',
                color: '#ffffff',
                fontWeight: '600',
                fontSize: '0.9rem',
                cursor: 'pointer',
                boxShadow: '0 8px 20px rgba(255, 0, 85, 0.35)',
              }}
            >
              View My Work
            </button>

            <a
              href="#About"
              style={{
                padding: '12px 22px',
                borderRadius: '999px',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                color: '#ffffff',
                fontWeight: '600',
                fontSize: '0.9rem',
                textDecoration: 'none',
              }}
            >
              About Me
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Center : Scroll Down Hint */}
      <div
        className="scroll-indicator"
        style={{
          position: 'absolute',
          bottom: '14px',
          left: '50%',
          transform: 'translateX(-50%)',
          color: 'rgba(255, 255, 255, 0.6)',
          fontSize: '0.75rem',
          letterSpacing: '2px',
          textTransform: 'uppercase',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '2px',
          pointerEvents: 'none',
        }}
      >
        <span>Scroll</span>
        <span style={{ fontSize: '1rem', color: '#ff0055' }}>↓</span>
      </div>
    </section>
  );
}

export default HeroText;
