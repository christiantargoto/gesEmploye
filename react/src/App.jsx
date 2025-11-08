// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import EmployesCruds from './pages/EmployesCruds';
import EmployeDetail from './pages/EmployeDetail';
import Navbar from './pages/Navbar';
import Footer from './pages/Footer';

const App = () => {
  return (
    <Router>
      <Navbar />
      <div className="min-vh-100"> {/* Contenu principal */}
        <Routes>
          <Route path="/" element={<EmployesCruds />} />
          <Route path="/employes/:id" element={<EmployeDetail />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
};

export default App;
