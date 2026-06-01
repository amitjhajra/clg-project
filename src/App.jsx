import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import AddSnippetPage from './pages/AddSnippetPage'
import Signup from './pages/Signup'
import Login from './pages/Login'
import EditSnippet from "./pages/EditSnippet";
// Import the new pages
import About from './pages/About';
import Contact from './pages/Contact';
import Feedback from './pages/Feedback';

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home/>}/> 
        <Route path='/addsnippet' element={<AddSnippetPage/>} />
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path="/edit/:id" element={<EditSnippet />} />
        
        {/* New Routes */}
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/feedback' element={<Feedback />} />
      </Routes>
    </div>
  )
}

export default App