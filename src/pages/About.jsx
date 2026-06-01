import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const stack = [
  { name: 'React.js',          color: '#22d3ee', bg: 'rgba(34,211,238,0.08)',  border: 'rgba(34,211,238,0.2)'  },
  { name: 'Tailwind CSS',      color: '#34d399', bg: 'rgba(52,211,153,0.08)',  border: 'rgba(52,211,153,0.2)'  },
  { name: 'Firebase Firestore',color: '#fbbf24', bg: 'rgba(251,191,36,0.08)',  border: 'rgba(251,191,36,0.2)'  },
  { name: 'Firebase Auth',     color: '#818cf8', bg: 'rgba(129,140,248,0.08)', border: 'rgba(129,140,248,0.2)' },
  { name: 'React Router',      color: '#f87171', bg: 'rgba(248,113,113,0.08)', border: 'rgba(248,113,113,0.2)' },
];

const features = [
  { emoji: '🗂️', title: 'Organize',  desc: 'Categorize snippets by programming language for quick access.' },
  { emoji: '🔍', title: 'Search',    desc: 'Instantly search your entire vault by title or description.' },
  { emoji: '✏️', title: 'Edit',      desc: 'Update and improve snippets as your knowledge grows.' },
  { emoji: '🔒', title: 'Secure',    desc: 'Personal vault locked to your account via Firebase Auth.' },
];

const About = () => {
  return (
    <div style={{ minHeight: '100vh', background: '#06090f', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <div style={{ flex: 1, padding: '3.5rem 1.5rem 5rem' }}>
        <div style={{ maxWidth: 780, margin: '0 auto' }}>

          {/* Hero */}
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(34,211,238,0.07)',
              border: '1px solid rgba(34,211,238,0.18)',
              borderRadius: 999, padding: '4px 14px', marginBottom: '1.25rem'
            }}>
              <span style={{ fontSize: '0.78rem', color: '#22d3ee', fontWeight: 700, letterSpacing: '0.06em' }}>
                ABOUT THE PROJECT
              </span>
            </div>
            <h1 style={{
              fontSize: 'clamp(1.8rem, 4vw, 2.75rem)',
              fontWeight: 800,
              color: '#e2e8f0',
              letterSpacing: '-0.03em',
              lineHeight: 1.2,
              marginBottom: '1rem'
            }}>
              About <span style={{
                background: 'linear-gradient(135deg,#22d3ee,#818cf8)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
              }}>CodeVault</span>
            </h1>
            <p style={{ fontSize: '1rem', color: '#64748b', lineHeight: 1.75, maxWidth: 560, margin: '0 auto' }}>
              A centralized vault designed to help developers store, organize, and instantly retrieve
              reusable code. Never lose a useful snippet again.
            </p>
          </div>

          {/* Features grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
            gap: '1rem',
            marginBottom: '2.5rem'
          }}>
            {features.map(f => (
              <div key={f.title} style={{
                background: '#101828',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 16,
                padding: '1.25rem',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '1.75rem', marginBottom: '0.6rem' }}>{f.emoji}</div>
                <h3 style={{ fontWeight: 700, fontSize: '0.95rem', color: '#e2e8f0', marginBottom: 6 }}>{f.title}</h3>
                <p style={{ fontSize: '0.8rem', color: '#64748b', lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>

          {/* Stack */}
          <div style={{
            background: '#101828',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: 20,
            padding: '1.75rem',
            marginBottom: '1.5rem'
          }}>
            <h2 style={{ fontWeight: 700, fontSize: '1.05rem', color: '#e2e8f0', marginBottom: '1rem' }}>
              Built With
            </h2>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {stack.map(s => (
                <span key={s.name} style={{
                  background: s.bg,
                  border: `1px solid ${s.border}`,
                  color: s.color,
                  padding: '5px 14px',
                  borderRadius: 999,
                  fontSize: '0.82rem',
                  fontWeight: 700
                }}>
                  {s.name}
                </span>
              ))}
            </div>
          </div>

          {/* Developer */}
          <div style={{
            background: '#101828',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: 20,
            padding: '1.75rem',
            display: 'flex',
            alignItems: 'center',
            gap: '1.25rem',
            flexWrap: 'wrap'
          }}>
            <div style={{
              width: 56, height: 56, borderRadius: '50%',
              background: 'linear-gradient(135deg,#22d3ee,#818cf8)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.4rem', flexShrink: 0
            }}>
              👨‍💻
            </div>
            <div>
              <h2 style={{ fontWeight: 700, fontSize: '1.05rem', color: '#e2e8f0', marginBottom: 6 }}>
                About the Developer
              </h2>
              <p style={{ fontSize: '0.88rem', color: '#64748b', lineHeight: 1.7, maxWidth: 580 }}>
                Developed by <strong style={{ color: '#e2e8f0' }}>Amit Jhajra</strong>, a third-year
                Computer Science Engineering (CSE) student at UIET, Kurukshetra University. Built as
                a practical full-stack project to streamline coding workflows and demonstrate
                modern frontend architecture capabilities.
              </p>
            </div>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default About;
