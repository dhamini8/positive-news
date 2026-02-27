import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import './App.css';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import AllNews from './pages/AllNews';
import CategoryNews from './pages/CategoryNews';
import NewsDetail from './pages/NewsDetail';
import Auth from './pages/Auth';
import Profile from './pages/Profile';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<AllNews />} />
              <Route path="/news" element={<AllNews />} />
              <Route path="/category/:category" element={<CategoryNews />} />
              <Route path="/news/:id" element={<NewsDetail />} />
              <Route path="/login" element={<Auth />} />
              <Route path="/signup" element={<Auth />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
