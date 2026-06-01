import React from 'react'
import Navbar from '../components/Navbar'
import Herosection from '../components/Herosection'
import Cardsection from '../components/Cardsection'
import Snippet from '../components/Snippet'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <div style={{ minHeight: '100vh', background: '#06090f', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <Herosection />
      <Cardsection />
      <Snippet />
      <Footer />
    </div>
  )
}

export default Home
