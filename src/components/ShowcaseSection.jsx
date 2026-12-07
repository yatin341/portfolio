import React, { useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Cpu, GitCommitHorizontal, Mic } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const CARDS = [
  {
    id: 'build',
    title: 'Build',
    description:
      'Architect Python & FastAPI AI applications combining Speech Recognition, Text-to-Speech (TTS), OpenCV vision, and LLM reasoning.',
    preview: 'prompt',
  },
  {
    id: 'run',
    title: 'Run',
    description:
      'Integrate Groq, Cloudflare FLUX, Magic Hour video, and local PyTorch MusicGen models into seamless multimodal user experiences.',
    preview: 'inference',
  },
  {
    id: 'keep',
    title: 'Keep',
    description:
      'Back applications with structured MySQL/SQL persistence, clean Git & GitHub version control, and strong algorithmic problem solving.',
    preview: 'history',
  },
];

function CardPreview({ type }) {
  if (type === 'prompt') {
    return (
      <div
        style={{
          width: '100%',
          backgroundColor: '#ffffff',
          borderRadius: '14px',
          padding: '16px 18px',
          border: '1px solid rgba(0, 0, 0, 0.06)',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
        }}
      >
        <div style={{ fontSize: '13.5px', color: '#1b1b1e', fontWeight: 450 }}>
          &ldquo;Jarvis, launch workspace and summarize notes&rdquo;
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11.5px',
              color: 'rgba(17, 17, 19, 0.5)',
            }}
          >
            FastAPI · Groq · ElevenLabs TTS
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                fontSize: '12px',
                fontWeight: 500,
                color: '#1b1b1e',
                padding: '4px 10px',
                borderRadius: '999px',
                backgroundColor: '#f3f3f6',
              }}
            >
              <Mic size={12} />
              Voice
            </span>
            <span
              style={{
                width: '26px',
                height: '26px',
                borderRadius: '999px',
                backgroundColor: '#111113',
                color: '#ffffff',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
              }}
            >
              ↑
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'inference') {
    return (
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div
          style={{
            alignSelf: 'center',
            backgroundColor: '#111113',
            color: '#ffffff',
            padding: '7px 14px',
            borderRadius: '999px',
            fontSize: '12px',
            fontWeight: 500,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '7px',
            boxShadow: '0 8px 20px rgba(0, 0, 0, 0.14)',
          }}
        >
          <Cpu size={13} />
          <span>Nova AI · Multimodal Pipeline</span>
        </div>

        <div
          style={{
            width: '100%',
            backgroundColor: '#ffffff',
            borderRadius: '14px',
            padding: '14px 16px',
            border: '1px solid rgba(0, 0, 0, 0.06)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)',
            fontFamily: 'var(--font-mono)',
            fontSize: '11.5px',
            display: 'flex',
            flexDirection: 'column',
            gap: '7px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#111113', fontWeight: 500 }}>
            <span>Pipelines · 4 active</span>
            <span style={{ color: '#0e9f6e' }}>Ready</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'rgba(17,17,19,0.62)' }}>
            <span>flux-2-klein-4b</span>
            <span>Image Gen/Edit</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'rgba(17,17,19,0.62)' }}>
            <span>magic-hour-video</span>
            <span>Text/Img to Video</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'rgba(17,17,19,0.62)' }}>
            <span>musicgen-small</span>
            <span>Local PyTorch</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        width: '100%',
        backgroundColor: '#ffffff',
        borderRadius: '14px',
        padding: '14px 16px',
        border: '1px solid rgba(0, 0, 0, 0.06)',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        fontSize: '12px',
      }}
    >
      {[
        { label: 'FastAPI routes & API integration', right: 'REST / JSON', done: true },
        { label: 'MySQL & SQL schema optimized', right: 'Indexed', done: true },
        { label: 'HackerRank DSA & Git workflow', right: 'Verified', done: true },
      ].map((row) => (
        <div
          key={row.label}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '5px 8px',
            borderRadius: '8px',
            backgroundColor: '#f7f7f9',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', color: '#1b1b1e' }}>
            <span
              style={{
                width: '16px',
                height: '16px',
                borderRadius: '999px',
                backgroundColor: '#111113',
                color: '#ffffff',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Check size={10} strokeWidth={2.5} />
            </span>
            {row.label}
          </span>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              color: 'rgba(17, 17, 19, 0.48)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            <GitCommitHorizontal size={11} />
            {row.right}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function ShowcaseSection() {
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <section
      id="capabilities"
      style={{
        position: 'relative',
        zIndex: 5,
        backgroundColor: '#f7f7f9',
        padding: '24px clamp(20px, 4vw, 48px) 96px',
      }}
    >
      <div style={{ maxWidth: '1320px', margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '24px',
          }}
        >
          {CARDS.map((card, idx) => {
            const isActive = activeIndex === idx;
            return (
              <ScrollReveal key={card.id} delay={idx * 110} yOffset={36} scaleFrom={0.96}>
                <article
                  onMouseEnter={() => setActiveIndex(idx)}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '22px',
                    padding: '22px',
                    border: isActive
                      ? '1px solid rgba(17, 17, 19, 0.14)'
                      : '1px solid rgba(0, 0, 0, 0.06)',
                    boxShadow: isActive
                      ? '0 20px 50px rgba(0, 0, 0, 0.06)'
                      : '0 6px 24px rgba(0, 0, 0, 0.025)',
                    transition: 'transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease',
                    transform: isActive ? 'translateY(-4px)' : 'translateY(0)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    minHeight: '420px',
                    height: '100%',
                  }}
                >
                  <div
                    style={{
                      backgroundColor: '#f3f3f6',
                      borderRadius: '16px',
                      padding: '24px 20px',
                      minHeight: '220px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '26px',
                    }}
                  >
                    <CardPreview type={card.preview} />
                  </div>

                  <div>
                    <h2
                      style={{
                        fontSize: '30px',
                        fontWeight: 500,
                        letterSpacing: '-0.03em',
                        color: '#111113',
                        marginBottom: '10px',
                      }}
                    >
                      {card.title}
                    </h2>
                    <p
                      style={{
                        fontSize: '14.5px',
                        lineHeight: 1.55,
                        color: 'rgba(17, 17, 19, 0.62)',
                      }}
                    >
                      {card.description}
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>

        <div
          style={{
            marginTop: '24px',
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'center',
            gap: '10px',
            fontFamily: 'var(--font-mono)',
            fontSize: '12.5px',
            color: 'rgba(17, 17, 19, 0.5)',
          }}
        >
          <button
            type="button"
            aria-label="Previous card"
            onClick={() => setActiveIndex((prev) => (prev - 1 + CARDS.length) % CARDS.length)}
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '999px',
              border: '1px solid rgba(0,0,0,0.1)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#111113',
            }}
          >
            <ChevronLeft size={14} />
          </button>
          <span>0{activeIndex + 1} / 0{CARDS.length}</span>
          <button
            type="button"
            aria-label="Next card"
            onClick={() => setActiveIndex((prev) => (prev + 1) % CARDS.length)}
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '999px',
              border: '1px solid rgba(0,0,0,0.1)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#111113',
            }}
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}
