import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "20907027-856c-4d54-bcdb-eaa7e2013125", 
          name: name,
          email: email,
          message: message,
        }),
      });
      
      const result = await response.json();
      
      if (result.success) {
        alert("Message sent successfully! 🚀");
        setName(''); 
        setEmail(''); 
        setMessage('');
      } else {
        alert("Something went wrong!");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Failed to send message.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputStyle = {
    width: '100%',
    background: '#0d1627',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: 10,
    padding: '0.65rem 0.9rem',
    color: '#e2e8f0',
    fontFamily: 'Outfit',
    fontSize: '0.9rem',
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s'
  };

  const labelStyle = {
    display: 'block',
    fontSize: '0.82rem',
    fontWeight: 600,
    color: '#94a3b8',
    marginBottom: 7
  };

  const focusHandlers = {
    onFocus: e => { e.target.style.borderColor = '#22d3ee'; e.target.style.boxShadow = '0 0 0 3px rgba(34,211,238,0.1)'; },
    onBlur:  e => { e.target.style.borderColor = 'rgba(255,255,255,0.07)'; e.target.style.boxShadow = 'none'; }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#06090f', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <div style={{
        flex: 1, display: 'flex', justifyContent: 'center',
        alignItems: 'center', padding: '3.5rem 1.5rem'
      }}>
        <div style={{
          background: '#101828',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 20,
          padding: '2.5rem',
          width: '100%',
          maxWidth: 500
        }}>
          {/* Header */}
          <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
            <div style={{
              width: 52, height: 52, borderRadius: '50%',
              background: 'rgba(34,211,238,0.08)',
              border: '1px solid rgba(34,211,238,0.18)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.4rem', margin: '0 auto 1rem'
            }}>
              💬
            </div>
            <h1 style={{ fontWeight: 800, fontSize: '1.5rem', color: '#e2e8f0', letterSpacing: '-0.02em', marginBottom: 6 }}>
              Get in Touch
            </h1>
            <p style={{ fontSize: '0.85rem', color: '#475569' }}>
              Have a question or want to work together? Send a message.
            </p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={labelStyle}>Your Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                style={inputStyle}
                {...focusHandlers}
              />
            </div>

            <div>
              <label style={labelStyle}>Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@example.com"
                style={inputStyle}
                {...focusHandlers}
              />
            </div>

            <div>
              <label style={labelStyle}>Message</label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can we help you?"
                style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6 }}
                {...focusHandlers}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className='btn-primary'
              style={{ 
                width: '100%', 
                padding: '0.75rem', 
                marginTop: '0.4rem',
                opacity: isSubmitting ? 0.7 : 1,
                cursor: isSubmitting ? 'not-allowed' : 'pointer'
              }}
            >
              {isSubmitting ? 'Sending...' : 'Send Message →'}
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Contact;