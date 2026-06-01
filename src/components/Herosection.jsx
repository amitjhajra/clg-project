import React from 'react';

const Herosection = () => {
  return (
    <div
      className='relative flex flex-col items-center justify-center text-center py-24 px-6 overflow-hidden dot-bg'
      style={{ minHeight: '420px' }}
    >
      {/* Ambient glow blobs */}
      <div style={{
        position: 'absolute', top: '10%', left: '20%',
        width: 320, height: 320,
        background: 'radial-gradient(circle, rgba(34,211,238,0.08), transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', bottom: '5%', right: '15%',
        width: 280, height: 280,
        background: 'radial-gradient(circle, rgba(129,140,248,0.07), transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none'
      }} />

      {/* Badge */}
      <div className='fade-up' style={{
        display: 'inline-flex', alignItems: 'center', gap: 8,
        background: 'rgba(34,211,238,0.08)',
        border: '1px solid rgba(34,211,238,0.2)',
        borderRadius: 999, padding: '4px 14px',
        marginBottom: '1.5rem'
      }}>
        <span style={{
          width: 7, height: 7, borderRadius: '50%',
          background: '#22d3ee',
          boxShadow: '0 0 8px #22d3ee',
          display: 'inline-block'
        }} />
        <span style={{ fontSize: '0.8rem', color: '#22d3ee', fontWeight: 600, letterSpacing: '0.05em' }}>
          YOUR PERSONAL CODE VAULT
        </span>
      </div>

      {/* Heading */}
      <h1 className='fade-up-1' style={{
        fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
        fontWeight: 800,
        lineHeight: 1.15,
        marginBottom: '1.25rem',
        color: '#e2e8f0',
        maxWidth: 720,
        letterSpacing: '-0.02em'
      }}>
        Centralized Code Vault<br />
        <span className='gradient-text'>Boost Your Productivity</span>
      </h1>

      {/* Subtext */}
      <p className='fade-up-2' style={{
        fontSize: '1.05rem',
        color: '#94a3b8',
        maxWidth: 520,
        lineHeight: 1.7,
        marginBottom: '2.5rem',
        fontWeight: 400
      }}>
        Store, organize, and instantly retrieve your reusable code snippets.
        Save time and focus on what matters — <strong style={{ color: '#e2e8f0', fontWeight: 600 }}>building</strong>.
      </p>

      {/* Decorative code preview */}
      <div className='fade-up-3' style={{
        display: 'flex', gap: 6, opacity: 0.5,
        fontFamily: 'JetBrains Mono', fontSize: '0.75rem',
        color: '#7ee787'
      }}>
        <span style={{ color: '#f97583' }}>const</span>
        <span style={{ color: '#79c0ff' }}>vault</span>
        <span>=</span>
        <span style={{ color: '#ffa657' }}>new</span>
        <span style={{ color: '#22d3ee' }}>CodeVault</span>
        <span>(</span>
        <span style={{ color: '#a5d6ff' }}>&#123; yours: true &#125;</span>
        <span>);</span>
      </div>
    </div>
  );
};

export default Herosection;
