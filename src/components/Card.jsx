import React from 'react';

const Card = ({ icon, title, description, bgColor, onClick }) => {
  return (
    <div
      onClick={onClick}
      className='glass-card'
      style={{
        width: 260,
        padding: '1.5rem 1.4rem',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem'
      }}
    >
      {/* Icon container */}
      <div style={{
        width: 46,
        height: 46,
        borderRadius: 12,
        background: 'rgba(34,211,238,0.1)',
        border: '1px solid rgba(34,211,238,0.2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#22d3ee',
        marginBottom: '0.25rem'
      }}>
        {icon}
      </div>

      <h2 style={{
        fontWeight: 700,
        fontSize: '1rem',
        color: '#e2e8f0',
        letterSpacing: '-0.01em'
      }}>
        {title}
      </h2>

      <p style={{
        fontSize: '0.85rem',
        color: '#94a3b8',
        lineHeight: 1.6,
        fontWeight: 400
      }}>
        {description}
      </p>

      {/* Arrow hint */}
      <span style={{
        marginTop: '0.25rem',
        fontSize: '0.8rem',
        color: '#22d3ee',
        fontWeight: 600,
        opacity: 0.7,
        display: 'flex',
        alignItems: 'center',
        gap: 4
      }}>
        Explore →
      </span>
    </div>
  );
};

export default Card;
