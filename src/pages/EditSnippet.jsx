import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";

const languages = ['JavaScript', 'React', 'Python', 'C++', 'Java'];

const EditSnippet = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("JavaScript");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchSingleSnippet = async () => {
      try {
        const docRef = doc(db, "snippets", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setTitle(data.title);
          setDesc(data.desc);
          setCode(data.code);
          setLanguage(data.language || "JavaScript");
        }
      } catch (error) {
        console.error("Error fetching document:", error);
      }
    };
    fetchSingleSnippet();
  }, [id]);

  const handleUpdate = async () => {
    setSaving(true);
    try {
      const docRef = doc(db, "snippets", id);
      await updateDoc(docRef, { title, desc, code, language });
      alert("Snippet updated successfully ✅");
      navigate("/");
    } catch (error) {
      alert("Failed to update snippet.");
    } finally {
      setSaving(false);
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
    <div style={{ minHeight: '100vh', background: '#06090f' }}>
      <Navbar />

      <div style={{
        display: 'flex', justifyContent: 'center',
        padding: '3rem 1.5rem 5rem'
      }}>
        <div style={{
          background: '#101828',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 20,
          padding: '2rem 2.25rem',
          width: '100%',
          maxWidth: 620
        }}>
          {/* Header */}
          <div style={{ marginBottom: '1.75rem' }}>
            <h2 style={{ fontWeight: 800, fontSize: '1.4rem', color: '#e2e8f0', letterSpacing: '-0.02em' }}>
              Edit Snippet ✏️
            </h2>
            <p style={{ fontSize: '0.82rem', color: '#475569', marginTop: 4 }}>
              Update your snippet details below
            </p>
          </div>

          {/* Title */}
          <div style={{ marginBottom: '1.1rem' }}>
            <label style={labelStyle}>Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              type="text"
              style={inputStyle}
              {...focusHandlers}
            />
          </div>

          {/* Language selector */}
          <div style={{ marginBottom: '1.1rem' }}>
            <label style={labelStyle}>Language</label>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {languages.map(lang => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLanguage(lang)}
                  style={{
                    padding: '0.4rem 1rem',
                    borderRadius: 999,
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    fontFamily: 'Outfit',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    background: language === lang ? 'rgba(34,211,238,0.12)' : 'rgba(255,255,255,0.04)',
                    border: language === lang ? '1px solid rgba(34,211,238,0.35)' : '1px solid rgba(255,255,255,0.08)',
                    color: language === lang ? '#22d3ee' : '#64748b'
                  }}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div style={{ marginBottom: '1.1rem' }}>
            <label style={labelStyle}>Description</label>
            <textarea
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              rows={2}
              style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6 }}
              {...focusHandlers}
            />
          </div>

          {/* Code */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={labelStyle}>Code</label>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              rows={8}
              style={{
                ...inputStyle,
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '0.82rem',
                background: '#070b14',
                lineHeight: 1.7,
                resize: 'vertical'
              }}
              {...focusHandlers}
            />
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: 10 }}>
            <button
              onClick={handleUpdate}
              disabled={saving}
              className='btn-primary'
              style={{ flex: 1, padding: '0.75rem', opacity: saving ? 0.7 : 1 }}
            >
              {saving ? 'Updating...' : '✓ Update Snippet'}
            </button>
            <button
              onClick={() => navigate("/")}
              className='btn-secondary'
              style={{ padding: '0.75rem 1.5rem' }}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditSnippet;
