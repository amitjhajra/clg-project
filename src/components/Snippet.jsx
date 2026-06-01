import React, { useEffect, useState } from "react";
import SnippetCard from "./SnippetCard";
import Sidebar from "./Sidebar";
import { collection, getDocs, deleteDoc, doc, query, where } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { db, auth } from "../firebase";
import { Link } from "react-router-dom";
import { FaSearch } from "react-icons/fa";

const Snippet = () => {
  const [snippets, setSnippets] = useState([]);
  const [selectedLanguage, setSelectedLanguage] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        fetchSnippets(currentUser.uid);
      } else {
        setSnippets([]);
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, []);

  const fetchSnippets = async (uid) => {
    try {
      const q = query(collection(db, "snippets"), where("userId", "==", uid));
      const querySnapshot = await getDocs(q);
      const loadedSnippets = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setSnippets(loadedSnippets);
    } catch (error) {
      console.error("Error fetching snippets: ", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (idToDelete) => {
    try {
      await deleteDoc(doc(db, "snippets", idToDelete));
      setSnippets(snippets.filter((item) => item.id !== idToDelete));
    } catch (error) {
      console.error("Error deleting document: ", error);
    }
  };

  const filteredSnippets = snippets.filter((item) => {
    const matchesLanguage = selectedLanguage === "All" || item.language === selectedLanguage;
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch =
      (item.title && item.title.toLowerCase().includes(searchLower)) ||
      (item.desc && item.desc.toLowerCase().includes(searchLower));
    return matchesLanguage && matchesSearch;
  });

  /* Loading */
  if (loading) return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '5rem', color: '#475569', fontSize: '0.9rem', gap: 10
    }}>
      <span style={{
        width: 18, height: 18, border: '2px solid #22d3ee',
        borderTop: '2px solid transparent', borderRadius: '50%',
        display: 'inline-block', animation: 'spin 0.8s linear infinite'
      }} />
      Loading snippets...
    </div>
  );

  /* Not logged in */
  if (!user) {
    return (
      <div id="snippets-section" style={{
        margin: '2rem auto',
        maxWidth: 700,
        background: '#101828',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 20,
        padding: '4rem 2.5rem',
        textAlign: 'center'
      }}>
        {/* Icon */}
        <div style={{
          width: 72, height: 72, borderRadius: '50%',
          background: 'rgba(34,211,238,0.08)',
          border: '1px solid rgba(34,211,238,0.2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 1.5rem',
          fontSize: '2rem'
        }}>
          👋
        </div>

        <h2 style={{
          fontSize: '2rem', fontWeight: 800, color: '#e2e8f0',
          marginBottom: '0.75rem', letterSpacing: '-0.02em'
        }}>
          Welcome to Code<span style={{ color: '#22d3ee' }}>Vault</span>
        </h2>

        <p style={{
          fontSize: '1rem', color: '#64748b', lineHeight: 1.7,
          maxWidth: 480, margin: '0 auto 2rem'
        }}>
          The ultimate place to store, organize, and retrieve your reusable code.
          Log in or sign up to access your personal snippet workspace.
        </p>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <Link to="/login" className='btn-primary' style={{ textDecoration: 'none', padding: '0.65rem 1.8rem' }}>
            Login
          </Link>
          <Link to="/signup" className='btn-secondary' style={{ textDecoration: 'none', padding: '0.65rem 1.8rem' }}>
            Sign Up
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div id="snippets-section" style={{
      background: '#0c1220',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      padding: '2.5rem 3rem 4rem',
      minHeight: '60vh'
    }}>
      {/* Header row */}
      <div style={{
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: 12
      }}>
        <div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#e2e8f0', letterSpacing: '-0.02em' }}>
            My Snippets
          </h2>
          <p style={{ fontSize: '0.82rem', color: '#475569', marginTop: 2 }}>
            {filteredSnippets.length} snippet{filteredSnippets.length !== 1 ? 's' : ''} found
          </p>
        </div>

        {/* Search */}
        <div style={{ position: 'relative' }}>
          <FaSearch size={13} style={{
            position: 'absolute', left: 14, top: '50%',
            transform: 'translateY(-50%)', color: '#475569'
          }} />
          <input
            id="search-input"
            type="text"
            placeholder="Search snippets..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className='form-input'
            style={{ width: 260, paddingLeft: '2.2rem' }}
          />
        </div>
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: '1.5rem', alignItems: 'start' }}>
        <Sidebar
          snippets={snippets}
          selectedLanguage={selectedLanguage}
          setSelectedLanguage={setSelectedLanguage}
        />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem', alignItems: 'start' }}>
          {filteredSnippets.length === 0 ? (
            <div style={{
              gridColumn: '1/-1', textAlign: 'center', padding: '3rem',
              color: '#475569', fontSize: '0.9rem'
            }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>🕵️</div>
              No snippets match your search.
            </div>
          ) : (
            filteredSnippets.map((item) => (
              <SnippetCard
                key={item.id} id={item.id} title={item.title}
                desc={item.desc} code={item.code} date={item.date}
                language={item.language} onDelete={handleDelete}
              />
            ))
          )}
        </div>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

export default Snippet;
