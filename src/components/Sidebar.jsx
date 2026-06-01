import React from 'react';
import { useNavigate } from "react-router-dom";
import { RxDashboard } from "react-icons/rx";
import js from '../assets/js.png';
import react from '../assets/react.svg';
import html from '../assets/html.png';
import java from '../assets/java.png';
import pyhton from '../assets/python.jpg';

const langConfig = [
  { key: 'JavaScript', icon: js, color: '#fbbf24' },
  { key: 'React',      icon: react, color: '#22d3ee' },
  { key: 'Python',     icon: pyhton, color: '#34d399' },
  { key: 'C++',        icon: null,  color: '#818cf8' },
  { key: 'Java',       icon: java,  color: '#f87171' },
];

const tags = ['auth', 'database', 'api', 'utility', 'snippet'];

const Sidebar = ({ snippets = [], selectedLanguage, setSelectedLanguage }) => {
  const navigate = useNavigate();

  const getCount = (lang) => snippets.filter((s) => s.language === lang).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingTop: '0.5rem' }}>

      {/* Add Snippet Button */}
      <button
        onClick={() => navigate('/addsnippet')}
        className='btn-primary'
        style={{ width: '100%', textAlign: 'center' }}
      >
        + New Snippet
      </button>

      {/* Language Filters */}
      <div style={{
        background: '#0c1220',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: 14,
        padding: '1rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.25rem'
      }}>
        <p style={{ fontSize: '0.72rem', fontWeight: 700, color: '#475569', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
          Languages
        </p>

        {/* All */}
        <button
          onClick={() => setSelectedLanguage("All")}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '0.5rem 0.75rem',
            borderRadius: 10,
            border: selectedLanguage === "All" ? '1px solid rgba(34,211,238,0.3)' : '1px solid transparent',
            background: selectedLanguage === "All" ? 'rgba(34,211,238,0.08)' : 'transparent',
            color: selectedLanguage === "All" ? '#22d3ee' : '#94a3b8',
            fontWeight: 600,
            fontSize: '0.85rem',
            cursor: 'pointer',
            transition: 'all 0.2s',
            fontFamily: 'Outfit',
            width: '100%'
          }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <RxDashboard size={14} />
            All Snippets
          </span>
          <span style={{
            background: 'rgba(255,255,255,0.06)', padding: '1px 8px',
            borderRadius: 999, fontSize: '0.72rem', color: '#64748b'
          }}>
            {snippets.length}
          </span>
        </button>

        {/* Per Language */}
        {langConfig.map(({ key, icon, color }) => (
          <button
            key={key}
            onClick={() => setSelectedLanguage(key)}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '0.5rem 0.75rem',
              borderRadius: 10,
              border: selectedLanguage === key ? `1px solid ${color}40` : '1px solid transparent',
              background: selectedLanguage === key ? `${color}12` : 'transparent',
              color: selectedLanguage === key ? color : '#94a3b8',
              fontWeight: 600,
              fontSize: '0.85rem',
              cursor: 'pointer',
              transition: 'all 0.2s',
              fontFamily: 'Outfit',
              width: '100%'
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {icon && <img src={icon} alt="" style={{ width: 16, height: 16, borderRadius: 3, objectFit: 'cover' }} />}
              {!icon && <span style={{ width: 16, height: 16, display: 'inline-block' }} />}
              {key}
            </span>
            <span style={{
              background: 'rgba(255,255,255,0.06)', padding: '1px 8px',
              borderRadius: 999, fontSize: '0.72rem', color: '#64748b'
            }}>
              {getCount(key)}
            </span>
          </button>
        ))}
      </div>

      {/* Tags */}
      <div style={{
        background: '#0c1220',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: 14,
        padding: '1rem'
      }}>
        <p style={{ fontSize: '0.72rem', fontWeight: 700, color: '#475569', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
          Tags
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
          {tags.map(tag => (
            <span key={tag} style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: '#64748b',
              fontSize: '0.75rem',
              fontWeight: 600,
              padding: '3px 11px',
              borderRadius: 999,
              cursor: 'pointer',
              transition: 'all 0.2s',
              fontFamily: 'Outfit'
            }}
              onMouseEnter={e => { e.target.style.color = '#94a3b8'; e.target.style.borderColor = 'rgba(255,255,255,0.15)'; }}
              onMouseLeave={e => { e.target.style.color = '#64748b'; e.target.style.borderColor = 'rgba(255,255,255,0.08)'; }}
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
