import React from 'react'
import About from './pages/About';
import { Route, Routes } from 'react-router-dom';
import BlogPost from './pages/BlogPost';
import Home from './pages/Home';
import Navbar from './components/Navbar';

const App = () => {
  return (
    <>
    <Navbar />
     <div className="content">
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/blog-post' element={<BlogPost />} />
      </Routes>
    </div> 
    </>
  )
}

export default App;
