import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";

const Feedback = () => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message || rating === 0) {
      alert("Please provide a rating and a message.");
      return;
    }
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, "feedback"), {
        rating,
        message,
        date: new Date().toLocaleDateString()
      });
      alert("Thank you for your feedback! 🚀");
      setMessage(''); setRating(0); setHover(0);
    } catch (error) {
      console.error("Error saving feedback:", error);
      alert("Failed to send feedback.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const ratingLabels = ['', 'Poor', 'Fair', 'Good', 'Great', 'Excellent'];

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
          borderTop: '3px solid #818cf8',
          borderRadius: 20,
          padding: '2.5rem',
          width: '100%',
          maxWidth: 500
        }}>
          {/* Header */}
          <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
            <div style={{
              width: 52, height: 52, borderRadius: '50%',
              background: 'rgba(129,140,248,0.1)',
              border: '1px solid rgba(129,140,248,0.25)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.4rem', margin: '0 auto 1rem'
            }}>
              ✨
            </div>
            <h1 style={{ fontWeight: 800, fontSize: '1.5rem', color: '#e2e8f0', letterSpacing: '-0.02em', marginBottom: 6 }}>
              Share Your Feedback
            </h1>
            <p style={{ fontSize: '0.85rem', color: '#475569' }}>
              Help us improve the Code Snippet Manager.
            </p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

            {/* Star Rating */}
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '0.82rem', fontWeight: 600, color: '#94a3b8', marginBottom: '0.9rem' }}>
                Rate your experience
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHover(star)}
                    onMouseLeave={() => setHover(rating)}
                    style={{
                      fontSize: '2.2rem',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      color: star <= (hover || rating) ? '#fbbf24' : '#1e293b',
                      transform: star <= (hover || rating) ? 'scale(1.15)' : 'scale(1)',
                      transition: 'all 0.15s ease',
                      filter: star <= (hover || rating) ? 'drop-shadow(0 0 6px rgba(251,191,36,0.5))' : 'none'
                    }}
                  >
                    ★
                  </button>
                ))}
              </div>
              {(hover || rating) > 0 && (
                <p style={{
                  marginTop: 8, fontSize: '0.8rem',
                  color: '#fbbf24', fontWeight: 600
                }}>
                  {ratingLabels[hover || rating]}
                </p>
              )}
            </div>

            {/* Message */}
            <div>
              <label style={{
                display: 'block', fontSize: '0.82rem', fontWeight: 600,
                color: '#94a3b8', marginBottom: 7
              }}>
                Tell us more
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={4}
                placeholder="What do you love? What could be better?"
                style={{
                  width: '100%',
                  background: '#0d1627',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 10,
                  padding: '0.65rem 0.9rem',
                  color: '#e2e8f0',
                  fontFamily: 'Outfit',
                  fontSize: '0.9rem',
                  outline: 'none',
                  resize: 'vertical',
                  lineHeight: 1.6,
                  transition: 'border-color 0.2s'
                }}
                onFocus={e => { e.target.style.borderColor = '#818cf8'; e.target.style.boxShadow = '0 0 0 3px rgba(129,140,248,0.1)'; }}
                onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.07)'; e.target.style.boxShadow = 'none'; }}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                width: '100%',
                background: isSubmitting ? 'rgba(129,140,248,0.4)' : 'linear-gradient(135deg,#818cf8,#6366f1)',
                color: '#fff',
                fontWeight: 700,
                padding: '0.75rem',
                borderRadius: 10,
                border: 'none',
                cursor: isSubmitting ? 'not-allowed' : 'pointer',
                fontFamily: 'Outfit',
                fontSize: '0.9rem',
                transition: 'all 0.2s',
                letterSpacing: '0.02em'
              }}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Feedback ✨'}
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Feedback;
