import React, { useState, useEffect } from 'react';
import { FaCode } from "react-icons/fa";
import { FaCircleUser } from "react-icons/fa6";
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../firebase";

const Navbar = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/");
    } catch (error) {
      console.error("Error logging out", error);
    }
  };

  const getActiveClass = ({ isActive }) =>
    `nav-link ${isActive ? 'bg-white/10 !text-[#22d3ee]' : ''}`;

  return (
    <div className='navbar flex justify-between items-center px-8 py-3.5'>

      {/* Brand */}
      <Link to="/" className='flex gap-2.5 items-center group'>
        <div className='w-8 h-8 rounded-lg flex items-center justify-center'
          style={{ background: 'linear-gradient(135deg,#22d3ee,#0891b2)' }}>
          <FaCode size={16} color="#06090f" />
        </div>
        <span style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: '1.05rem', color: '#e2e8f0', letterSpacing: '0.01em' }}>
          Code<span style={{ color: '#22d3ee' }}>Vault</span>
        </span>
      </Link>

      {/* Nav Links */}
      <div className='flex gap-1 items-center'>
        <NavLink className={getActiveClass} to='/'>Home</NavLink>
        <NavLink className={getActiveClass} to='/about'>About</NavLink>
        <NavLink className={getActiveClass} to='/contact'>Contact</NavLink>
        <NavLink className={getActiveClass} to='/feedback'>Feedback</NavLink>
        {user && (
          <NavLink className={getActiveClass} to='/addSnippet'>
            <span style={{ color: '#22d3ee' }}>+</span> Add Snippet
          </NavLink>
        )}
      </div>

      {/* Auth */}
      <div className='flex gap-3 items-center'>
        {user ? (
          <>
            <div className='flex items-center gap-2 px-3 py-1.5 rounded-lg'
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <FaCircleUser size={16} style={{ color: '#22d3ee' }} />
              <span style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 500 }}>
                {user.email.split('@')[0]}
              </span>
            </div>
            <button
              onClick={handleLogout}
              style={{
                background: 'rgba(248,113,113,0.12)',
                border: '1px solid rgba(248,113,113,0.25)',
                color: '#f87171',
                padding: '0.4rem 1rem',
                borderRadius: '8px',
                fontSize: '0.85rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s',
                fontFamily: 'Outfit'
              }}
              onMouseEnter={e => e.target.style.background='rgba(248,113,113,0.22)'}
              onMouseLeave={e => e.target.style.background='rgba(248,113,113,0.12)'}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to='/login'
              style={{
                color: '#94a3b8',
                border: '1px solid rgba(255,255,255,0.1)',
                padding: '0.4rem 1.1rem',
                borderRadius: '8px',
                fontSize: '0.85rem',
                fontWeight: 600,
                textDecoration: 'none',
                transition: 'all 0.2s',
                fontFamily: 'Outfit'
              }}
            >
              Login
            </Link>
            <Link
              to='/signup'
              className='btn-primary'
              style={{ textDecoration: 'none', fontSize: '0.85rem' }}
            >
              Sign Up
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;
