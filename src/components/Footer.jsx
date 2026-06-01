import React from 'react';
import { FaFacebook, FaInstagram, FaYoutube, FaCode } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer style={{
      background: '#070b14',
      borderTop: '1px solid rgba(255,255,255,0.07)',
      padding: '1.25rem 2.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: '0.75rem'
    }}>
      {/* Brand */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{
          width: 26, height: 26, borderRadius: 7,
          background: 'linear-gradient(135deg,#22d3ee,#0891b2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <FaCode size={12} color="#06090f" />
        </div>
        <span style={{ fontWeight: 700, fontSize: '0.9rem', color: '#e2e8f0' }}>
          Code<span style={{ color: '#22d3ee' }}>Vault</span>
        </span>
      </div>

      {/* Copyright */}
      <span style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 400 }}>
        © 2026 Snippet Manager Project · All Rights Reserved
      </span>

      {/* Socials */}
      <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
        {[FaFacebook, FaXTwitter, FaInstagram, FaYoutube].map((Icon, i) => (
          <Icon
            key={i}
            size={16}
            style={{
              color: '#475569',
              cursor: 'pointer',
              transition: 'color 0.2s'
            }}
            onMouseEnter={e => e.currentTarget.style.color = '#22d3ee'}
            onMouseLeave={e => e.currentTarget.style.color = '#475569'}
          />
        ))}
      </div>
    </footer>
  );
};

export default Footer;
