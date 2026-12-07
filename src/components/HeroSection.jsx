import React, { useMemo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import ParticleCanvas from './ParticleCanvas';

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function interpolateBg(progress) {
  // Exact 00:00 -> 00:05 curve: #000000 -> #727277 (00:03) -> #f7f7f9 (00:04-00:05)
  if (progress < 0.34) {
    return '#000000';
  }
  if (progress < 0.62) {
    const t = (progress - 0.34) / 0.28;
    const eased = t * t * (3 - 2 * t);
    const r = Math.round(lerp(0, 114, eased));
    const g = Math.round(lerp(0, 114, eased));
    const b = Math.round(lerp(0, 119, eased));
    return `rgb(${r}, ${g}, ${b})`;
  }
  const t = Math.min(1, (progress - 0.62) / 0.24);
  const eased = t * t * (3 - 2 * t);
  const r = Math.round(lerp(114, 247, eased));
  const g = Math.round(lerp(114, 247, eased));
  const b = Math.round(lerp(119, 249, eased));
  return `rgb(${r}, ${g}, ${b})`;
}

export default function HeroSection({ scrollProgress }) {
  const bgColor = useMemo(() => interpolateBg(scrollProgress), [scrollProgress]);

  // Hero text fades cleanly out during the start of the scroll zoom (00:01 -> 00:02)
  const textOpacity = Math.max(0, 1 - scrollProgress * 3.8);
  const textTranslateY = scrollProgress * -36;

  // Keep fixed particle canvas mounted & pinned dead-center until past the watermark phase
  const layerVisible = scrollProgress < 0.995;

  return (
    <section
      id="top"
      style={{
        position: 'relative',
        height: '148vh',
        backgroundColor: 'transparent',
      }}
    >
      {layerVisible && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            width: '100%',
            height: '100vh',
            overflow: 'hidden',
            backgroundColor: bgColor,
            zIndex: 1,
            pointerEvents: 'none',
          }}
        >
          {/* Subtle radial spotlight behind the particle portrait */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(circle at 50% 42%, rgba(125, 118, 210, 0.14) 0%, rgba(0, 0, 0, 0) 54%)',
              opacity: Math.max(0, 1 - scrollProgress * 2.2),
              pointerEvents: 'none',
            }}
          />

          {/* Interactive 3D WebGL2 Particle Portrait + Orbiting Icons */}
          <ParticleCanvas scrollProgress={scrollProgress} />

          {/* Subtle bottom vignette so foreground headline has high contrast */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 0,
              height: '38vh',
              background:
                'linear-gradient(to top, rgba(0, 0, 0, 0.88) 0%, rgba(0, 0, 0, 0.45) 48%, rgba(0, 0, 0, 0) 100%)',
              opacity: textOpacity,
              pointerEvents: 'none',
            }}
          />
        </div>
      )}

      {/* Hero Typography + Contact CTA + Scroll & Explore (pinned at bottom during 00:00 -> 00:01) */}
      <div
        style={{
          position: 'fixed',
          left: 0,
          right: 0,
          bottom: 'clamp(28px, 5vh, 48px)',
          padding: '0 clamp(20px, 4vw, 48px)',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '24px',
          flexWrap: 'wrap',
          opacity: textOpacity,
          transform: `translateY(${textTranslateY}px)`,
          pointerEvents: textOpacity < 0.05 ? 'none' : 'auto',
          zIndex: 10,
        }}
      >
        <div>
          <p
            style={{
              fontSize: '11.5px',
              fontWeight: 500,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'rgba(245, 245, 247, 0.72)',
              marginBottom: '12px',
            }}
          >
            AI/ML ENGINEER · YATIN JANGRA
          </p>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'clamp(18px, 3vw, 34px)',
              flexWrap: 'wrap',
            }}
          >
            <h1
              style={{
                fontSize: 'clamp(40px, 6.2vw, 74px)',
                fontWeight: 400,
                lineHeight: 0.98,
                letterSpacing: '-0.035em',
                color: '#ffffff',
              }}
            >
              AI/ML{' '}
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontWeight: 400,
                  letterSpacing: '-0.015em',
                }}
              >
                Engineer.
              </span>
            </h1>

            <a
              href="#contact"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: '#ffffff',
                color: '#0b0b0d',
                padding: '13px 24px',
                borderRadius: '10px',
                fontSize: '15px',
                fontWeight: 550,
                letterSpacing: '-0.01em',
                boxShadow: '0 8px 30px rgba(0, 0, 0, 0.45)',
                transition: 'transform 0.2s ease, background-color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.backgroundColor = '#f0f0f5';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.backgroundColor = '#ffffff';
              }}
            >
              <span>Contact</span>
              <ArrowUpRight size={17} strokeWidth={2} />
            </a>
          </div>
        </div>

        {/* Bottom-right Scroll & Explore indicator */}
        <a
          href="#stack"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '12.5px',
            color: 'rgba(245, 245, 247, 0.65)',
            paddingBottom: '6px',
            transition: 'color 0.2s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(245, 245, 247, 0.65)')}
        >
          <span>Scroll &amp; Explore</span>
          <span
            style={{
              width: '16px',
              height: '22px',
              borderRadius: '999px',
              border: '1px solid rgba(255,255,255,0.45)',
              display: 'inline-flex',
              alignItems: 'flex-start',
              justifyContent: 'center',
              paddingTop: '4px',
            }}
          >
            <span
              className="pulse-dot"
              style={{
                width: '3px',
                height: '5px',
                borderRadius: '999px',
                backgroundColor: '#ffffff',
              }}
            />
          </span>
        </a>
      </div>
    </section>
  );
}
