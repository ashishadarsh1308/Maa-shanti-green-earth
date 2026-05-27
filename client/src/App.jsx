import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AboutUsDetail from './pages/AboutUsDetail';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/aboutusdetail" element={<AboutUsDetail />} />
      </Routes>
    </Router>
  );
}

export default App;
