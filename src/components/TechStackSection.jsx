import React from 'react';
import ScrollReveal from './ScrollReveal';

const MARQUEE_SKILLS = [
  { name: 'Python', tag: 'core' },
  { name: 'Machine Learning', tag: 'modeling' },
  { name: 'Generative AI', tag: 'llms & diffusion' },
  { name: 'OpenCV', tag: 'vision' },
  { name: 'FastAPI', tag: 'apis' },
  { name: 'Speech Recognition', tag: 'voice' },
  { name: 'Text-to-Speech (TTS)', tag: 'audio' },
  { name: 'MySQL / SQL', tag: 'databases' },
  { name: 'API Integration', tag: 'systems' },
  { name: 'Git & GitHub', tag: 'workflow' },
];

const ALL_SKILLS = [
  'Python',
  'OpenCV',
  'Machine Learning',
  'Generative AI',
  'FastAPI',
  'Speech Recognition',
  'Text-to-Speech (TTS)',
  'MySQL',
  'SQL',
  'API Integration',
  'Problem Solving',
  'Git & GitHub',
];

export default function TechStackSection() {
  const repeated = [...MARQUEE_SKILLS, ...MARQUEE_SKILLS];

  return (
    <section
      id="stack"
      style={{
        position: 'relative',
        zIndex: 5,
        backgroundColor: 'transparent',
        paddingTop: '48px',
        paddingBottom: '48px',
        overflow: 'hidden',
      }}
    >
      <ScrollReveal yOffset={22}>
        <p
          style={{
            textAlign: 'center',
            fontSize: '13.5px',
            fontWeight: 450,
            color: 'rgba(17, 17, 19, 0.48)',
            letterSpacing: '-0.01em',
            marginBottom: '34px',
          }}
        >
          Core skills &amp; engineering stack
        </p>
      </ScrollReveal>

      <div
        style={{
          position: 'relative',
          width: '100%',
          overflow: 'hidden',
          maskImage:
            'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)',
        }}
      >
        <div className="marquee-track">
          {repeated.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              style={{
                display: 'inline-flex',
                alignItems: 'baseline',
                gap: '8px',
                padding: '0 clamp(24px, 3.6vw, 48px)',
                whiteSpace: 'nowrap',
              }}
            >
              <span
                style={{
                  fontSize: 'clamp(19px, 2.2vw, 24px)',
                  fontWeight: 600,
                  letterSpacing: '-0.025em',
                  color: '#1b1b1e',
                }}
              >
                {item.name}
              </span>
              <span
                style={{
                  fontSize: '12.5px',
                  fontWeight: 450,
                  color: 'rgba(17, 17, 19, 0.42)',
                }}
              >
                {item.tag}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Complete scannable skill pills */}
      <ScrollReveal delay={80} yOffset={20}>
        <div
          style={{
            maxWidth: '960px',
            margin: '38px auto 0',
            padding: '0 clamp(20px, 4vw, 48px)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '10px',
          }}
        >
          {ALL_SKILLS.map((skill) => (
            <span
              key={skill}
              style={{
                fontSize: '13px',
                fontWeight: 500,
                color: '#1b1b1e',
                backgroundColor: '#ffffff',
                border: '1px solid rgba(0, 0, 0, 0.08)',
                padding: '7px 14px',
                borderRadius: '999px',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.02)',
              }}
            >
              {skill}
            </span>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
