import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Donation from './pages/Donation';
import Membership from './pages/Membership';
import Constitution from './pages/Constitution';
import Events from './pages/Events';
import Gallery from './pages/Gallery';

const App = () => {
  return (
    
      <div className='bg-gray-950 text-white min-h-screen'>
        <Navbar />

        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/donation' element={<Donation />} />
          <Route path='/membership' element={<Membership />} />
          <Route path='/constitution' element={<Constitution />} />
          <Route path='/events' element={<Events />} />
          <Route path='/gallery' element={<Gallery />} />
        </Routes>

        <Footer />
      </div>
 
  );
}

export default App;