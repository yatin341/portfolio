import React from 'react';

export default function Navbar({ isLightMode }) {
  const textColor = isLightMode ? '#111113' : '#f5f5f7';
  const mutedColor = isLightMode ? 'rgba(17, 17, 19, 0.72)' : 'rgba(245, 245, 247, 0.78)';
  const navBg = isLightMode
    ? 'rgba(247, 247, 249, 0.78)'
    : 'rgba(0, 0, 0, 0.15)';
  const navBorder = isLightMode
    ? '1px solid rgba(0, 0, 0, 0.06)'
    : '1px solid rgba(255, 255, 255, 0.05)';
  const pillBg = isLightMode ? '#111113' : '#ffffff';
  const pillColor = isLightMode ? '#ffffff' : '#0b0b0d';

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        height: '68px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 clamp(20px, 4vw, 48px)',
        backgroundColor: navBg,
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        borderBottom: navBorder,
        transition: 'background-color 0.35s ease, border-color 0.35s ease, color 0.35s ease',
        color: textColor,
      }}
    >
      {/* Left Brand Mark */}
      <a
        href="#top"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          fontSize: '17px',
          fontWeight: 600,
          letterSpacing: '-0.03em',
          color: textColor,
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 17.5L10.5 6.5H13.5L7 17.5H4Z" fill="currentColor" />
          <path d="M11.5 17.5L18 6.5H20.5L14 17.5H11.5Z" fill="currentColor" fillOpacity="0.65" />
        </svg>
        <span>yatin</span>
      </a>

      {/* Right Navigation + Contact Pill */}
      <nav
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'clamp(14px, 2.3vw, 28px)',
          fontSize: '14px',
          fontWeight: 450,
        }}
      >
        <a
          href="#stack"
          style={{ color: mutedColor, transition: 'color 0.2s ease' }}
          onMouseEnter={(e) => (e.currentTarget.style.color = textColor)}
          onMouseLeave={(e) => (e.currentTarget.style.color = mutedColor)}
        >
          Skills
        </a>
        <a
          href="#projects"
          style={{ color: mutedColor, transition: 'color 0.2s ease' }}
          onMouseEnter={(e) => (e.currentTarget.style.color = textColor)}
          onMouseLeave={(e) => (e.currentTarget.style.color = mutedColor)}
        >
          Projects
        </a>
        <a
          href="https://github.com/yatin341"
          target="_blank"
          rel="noreferrer"
          style={{ color: mutedColor, transition: 'color 0.2s ease' }}
          onMouseEnter={(e) => (e.currentTarget.style.color = textColor)}
          onMouseLeave={(e) => (e.currentTarget.style.color = mutedColor)}
        >
          GitHub
        </a>
        <a
          href="https://www.hackerrank.com/profile/yatinjangra97"
          target="_blank"
          rel="noreferrer"
          style={{ color: mutedColor, transition: 'color 0.2s ease' }}
          onMouseEnter={(e) => (e.currentTarget.style.color = textColor)}
          onMouseLeave={(e) => (e.currentTarget.style.color = mutedColor)}
        >
          HackerRank
        </a>
        <a
          href="#contact"
          style={{
            backgroundColor: pillBg,
            color: pillColor,
            padding: '8px 18px',
            borderRadius: '999px',
            fontSize: '13.5px',
            fontWeight: 550,
            letterSpacing: '-0.01em',
            transition: 'transform 0.2s ease, opacity 0.2s ease, background-color 0.35s ease, color 0.35s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-1px)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
        >
          Contact
        </a>
      </nav>
    </header>
  );
}
