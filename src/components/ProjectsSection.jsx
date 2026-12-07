import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const PROJECTS = [
  {
    index: '01',
    title: 'JARVIS — AI Voice Assistant',
    metric: 'Speech Recognition · TTS · Groq LLM',
    summary:
      'Python & FastAPI personal voice assistant featuring wake-word activation, Google Speech Recognition, ElevenLabs TTS (with pyttsx3 fallback), voice typing, YouTube & browser automation, and persistent rolling conversation memory.',
    stack: ['Python', 'FastAPI', 'Speech Recognition', 'Text-to-Speech (TTS)', 'API Integration'],
    href: 'https://github.com/yatin341',
  },
  {
    index: '02',
    title: 'Nova AI — Multimodal Generative AI',
    metric: 'Text · Image · Video · Local MusicGen',
    summary:
      'Unified multimodal AI assistant integrating Groq LLM chat with live web search, FLUX 2 Klein 4B image generation & editing via Cloudflare Workers AI, Magic Hour text-to-video & image-to-video animation, and local PyTorch MusicGen synthesis.',
    stack: ['Python', 'Generative AI', 'Machine Learning', 'FastAPI', 'API Integration'],
    href: 'https://github.com/yatin341',
  },
  {
    index: '03',
    title: 'HackerRank, OpenCV & SQL Systems',
    metric: 'Problem Solving · OpenCV · MySQL',
    summary:
      'Algorithmic problem-solving profile on HackerRank alongside real-time computer vision pipelines with OpenCV and structured relational data engineering in MySQL and SQL.',
    stack: ['Problem Solving', 'OpenCV', 'MySQL', 'SQL', 'Git & GitHub'],
    href: 'https://www.hackerrank.com/profile/yatinjangra97',
  },
];

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      style={{
        position: 'relative',
        zIndex: 5,
        backgroundColor: '#f7f7f9',
        padding: '32px clamp(20px, 4vw, 48px) 96px',
        borderTop: '1px solid rgba(0, 0, 0, 0.06)',
      }}
    >
      <div style={{ maxWidth: '1320px', margin: '0 auto', paddingTop: '56px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
            marginBottom: '40px',
          }}
        >
          <div>
            <p
              style={{
                fontSize: '12px',
                fontWeight: 500,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'rgba(17, 17, 19, 0.48)',
                marginBottom: '10px',
              }}
            >
              Featured Projects
            </p>
            <h2
              style={{
                fontSize: 'clamp(32px, 4.2vw, 48px)',
                fontWeight: 450,
                letterSpacing: '-0.03em',
                color: '#111113',
              }}
            >
              Engineering{' '}
              <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic' }}>
                Systems.
              </span>
            </h2>
          </div>

          <p
            style={{
              maxWidth: '430px',
              fontSize: '14.5px',
              lineHeight: 1.6,
              color: 'rgba(17, 17, 19, 0.6)',
            }}
          >
            Real-world AI voice assistants, multimodal generative media workflows, and
            full-stack Python systems built by Yatin Jangra.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {PROJECTS.map((project, idx) => (
            <ScrollReveal key={project.index} delay={idx * 90} yOffset={26}>
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '18px',
                  padding: '26px clamp(20px, 3vw, 32px)',
                  border: '1px solid rgba(0, 0, 0, 0.06)',
                  display: 'grid',
                  gridTemplateColumns: 'minmax(48px, 60px) 1fr auto',
                  alignItems: 'center',
                  gap: '20px',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.borderColor = 'rgba(17, 17, 19, 0.16)';
                  e.currentTarget.style.boxShadow = '0 14px 36px rgba(0, 0, 0, 0.05)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'rgba(0, 0, 0, 0.06)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '13px',
                    color: 'rgba(17, 17, 19, 0.42)',
                  }}
                >
                  {project.index}
                </span>

                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      flexWrap: 'wrap',
                      marginBottom: '6px',
                    }}
                  >
                    <h3
                      style={{
                        fontSize: '20px',
                        fontWeight: 550,
                        letterSpacing: '-0.02em',
                        color: '#111113',
                      }}
                    >
                      {project.title}
                    </h3>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11.5px',
                        padding: '3px 10px',
                        borderRadius: '999px',
                        backgroundColor: '#f2f2f5',
                        color: '#1b1b1e',
                      }}
                    >
                      {project.metric}
                    </span>
                  </div>

                  <p
                    style={{
                      fontSize: '14.5px',
                      lineHeight: 1.55,
                      color: 'rgba(17, 17, 19, 0.62)',
                      marginBottom: '12px',
                      maxWidth: '780px',
                    }}
                  >
                    {project.summary}
                  </p>

                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        style={{
                          fontSize: '12px',
                          color: 'rgba(17, 17, 19, 0.56)',
                          border: '1px solid rgba(0, 0, 0, 0.08)',
                          padding: '3px 10px',
                          borderRadius: '999px',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <span
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '999px',
                    backgroundColor: '#f3f3f6',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#111113',
                  }}
                >
                  <ArrowUpRight size={18} />
                </span>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
