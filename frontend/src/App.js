import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import UniversityPage from './pages/UniversityPage';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/university/:slug" element={<UniversityPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
