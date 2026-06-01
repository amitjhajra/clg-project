import React, { useState } from "react";
import { TiTick } from "react-icons/ti";
import { useNavigate } from "react-router-dom";

const langColors = {
  JavaScript: { bg: 'rgba(234,179,8,0.1)', border: 'rgba(234,179,8,0.3)', color: '#fbbf24' },
  React:      { bg: 'rgba(34,211,238,0.1)', border: 'rgba(34,211,238,0.3)', color: '#22d3ee' },
  Python:     { bg: 'rgba(52,211,153,0.1)', border: 'rgba(52,211,153,0.3)', color: '#34d399' },
  'C++':      { bg: 'rgba(129,140,248,0.1)', border: 'rgba(129,140,248,0.3)', color: '#818cf8' },
  Java:       { bg: 'rgba(248,113,113,0.1)', border: 'rgba(248,113,113,0.3)', color: '#f87171' },
};

const SnippetCard = ({ id, title, desc, code, date, language, onDelete }) => {
  const [copy, setCopy] = useState(false);
  const navigate = useNavigate();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopy(true);
      setTimeout(() => setCopy(false), 1500);
    } catch (err) {
      console.log("Unable to copy", err);
    }
  };

  const lang = langColors[language] || { bg: 'rgba(148,163,184,0.1)', border: 'rgba(148,163,184,0.3)', color: '#94a3b8' };

  return (
    <div style={{
      background: '#101828',
      border: '1px solid rgba(255,255,255,0.07)',
      borderRadius: 16,
      padding: '1.1rem',
      transition: 'all 0.25s ease',
      cursor: 'default',
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem'
    }}
      onMouseEnter={e => {
        e.currentTarget.style.border = '1px solid rgba(34,211,238,0.25)';
        e.currentTarget.style.boxShadow = '0 0 24px rgba(34,211,238,0.07), 0 8px 32px rgba(0,0,0,0.4)';
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.border = '1px solid rgba(255,255,255,0.07)';
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
        <h3 style={{
          fontWeight: 700,
          fontSize: '0.95rem',
          color: '#e2e8f0',
          lineHeight: 1.4,
          letterSpacing: '-0.01em',
          flex: 1
        }}>
          {title}
        </h3>
        {/* Language badge */}
        <span style={{
          background: lang.bg,
          border: `1px solid ${lang.border}`,
          color: lang.color,
          fontSize: '0.68rem',
          fontWeight: 700,
          padding: '2px 9px',
          borderRadius: 999,
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
          whiteSpace: 'nowrap',
          flexShrink: 0
        }}>
          {language || 'code'}
        </span>
      </div>

      {/* Description */}
      {desc && (
        <p style={{
          fontSize: '0.82rem',
          color: '#64748b',
          lineHeight: 1.6,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {desc}
        </p>
      )}

      {/* Code block */}
      {code && (
        <pre className='code-block'>
          {code}
        </pre>
      )}

      {/* Footer */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '0.25rem',
        flexWrap: 'wrap',
        gap: 6
      }}>
        <span style={{ fontSize: '0.72rem', color: '#334155', fontWeight: 500 }}>{date}</span>

        <div style={{ display: 'flex', gap: 6 }}>
          {/* Copy */}
          <button
            onClick={handleCopy}
            style={{
              background: copy ? 'rgba(52,211,153,0.15)' : 'rgba(34,211,238,0.1)',
              border: `1px solid ${copy ? 'rgba(52,211,153,0.35)' : 'rgba(34,211,238,0.25)'}`,
              color: copy ? '#34d399' : '#22d3ee',
              padding: '3px 12px',
              borderRadius: 999,
              fontSize: '0.72rem',
              fontWeight: 700,
              cursor: 'pointer',
              fontFamily: 'Outfit',
              display: 'flex',
              alignItems: 'center',
              gap: 3,
              transition: 'all 0.2s'
            }}
          >
            {copy ? <><TiTick size={13} /> Copied</> : 'Copy'}
          </button>

          {/* Edit */}
          <button
            onClick={() => navigate(`/edit/${id}`)}
            style={{
              background: 'rgba(129,140,248,0.1)',
              border: '1px solid rgba(129,140,248,0.25)',
              color: '#818cf8',
              padding: '3px 12px',
              borderRadius: 999,
              fontSize: '0.72rem',
              fontWeight: 700,
              cursor: 'pointer',
              fontFamily: 'Outfit',
              transition: 'all 0.2s'
            }}
          >
            Edit
          </button>

          {/* Delete */}
          <button
            onClick={() => onDelete(id)}
            style={{
              background: 'rgba(248,113,113,0.08)',
              border: '1px solid rgba(248,113,113,0.2)',
              color: '#f87171',
              padding: '3px 12px',
              borderRadius: 999,
              fontSize: '0.72rem',
              fontWeight: 700,
              cursor: 'pointer',
              fontFamily: 'Outfit',
              transition: 'all 0.2s'
            }}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default SnippetCard;
