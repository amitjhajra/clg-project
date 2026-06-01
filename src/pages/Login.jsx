import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate, Link } from "react-router-dom";
import { FaCode } from "react-icons/fa";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Login successful ✅");
      navigate("/");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#06090f',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem',
      backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)',
      backgroundSize: '28px 28px'
    }}>
      {/* Ambient glow */}
      <div style={{
        position: 'fixed', top: '20%', left: '30%',
        width: 400, height: 400,
        background: 'radial-gradient(circle, rgba(34,211,238,0.05), transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none'
      }} />

      <div style={{
        background: '#101828',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 20,
        padding: '2.5rem',
        width: '100%',
        maxWidth: 400,
        position: 'relative'
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.75rem' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 10
          }}>
            <div style={{
              width: 40, height: 40, borderRadius: 12,
              background: 'linear-gradient(135deg,#22d3ee,#0891b2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <FaCode size={18} color="#06090f" />
            </div>
            <span style={{ fontWeight: 800, fontSize: '1.3rem', color: '#e2e8f0' }}>
              Code<span style={{ color: '#22d3ee' }}>Vault</span>
            </span>
          </div>
        </div>

        <h2 style={{
          textAlign: 'center', fontWeight: 700, fontSize: '1.3rem',
          color: '#e2e8f0', marginBottom: '0.4rem'
        }}>
          Welcome back 👋
        </h2>
        <p style={{ textAlign: 'center', color: '#475569', fontSize: '0.85rem', marginBottom: '1.75rem' }}>
          Sign in to access your snippets
        </p>

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#94a3b8', marginBottom: 6 }}>
              Email address
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className='form-input'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#94a3b8', marginBottom: 6 }}>
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className='form-input'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className='btn-primary' style={{ marginTop: '0.5rem', width: '100%', padding: '0.75rem' }}>
            Sign In
          </button>
        </form>

        {/* Divider */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 12,
          margin: '1.25rem 0',
          color: '#1e293b', fontSize: '0.8rem'
        }}>
          <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.07)' }} />
          <span style={{ color: '#334155' }}>or</span>
          <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.07)' }} />
        </div>

        <p style={{ textAlign: 'center', fontSize: '0.85rem', color: '#475569' }}>
          Don't have an account?{' '}
          <Link to="/signup" style={{ color: '#22d3ee', fontWeight: 600, textDecoration: 'none' }}>
            Sign up free
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
