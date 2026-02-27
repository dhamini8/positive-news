import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaUser, FaSignInAlt, FaUserPlus, FaSignOutAlt } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <div className="logo">
          <h1>Positive News</h1>
        </div>

        <ul className="nav-links">
          <li><NavLink to="/news" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>All</NavLink></li>
          <li><NavLink to="/category/sports" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>Sports</NavLink></li>
          <li><NavLink to="/category/health" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>Health</NavLink></li>
          <li><NavLink to="/category/environment" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>Environment</NavLink></li>
          <li className="nav-item-dropdown">
            <span className="nav-item dropdown-toggle">More <i className="arrow-down"></i></span>
            <ul className="dropdown-menu">
              <li><NavLink to="/category/education" className="dropdown-item">Education</NavLink></li>
              <li><NavLink to="/category/community" className="dropdown-item">Community</NavLink></li>
              <li><NavLink to="/category/innovation" className="dropdown-item">Innovation</NavLink></li>
            </ul>
          </li>
        </ul>

        <ul className="auth-links">
          {user ? (
            <>
              <li><Link to="/profile" className="icon-link" title="Profile"><FaUser /></Link></li>
              <li><button onClick={logout} className="icon-btn" title="Logout"><FaSignOutAlt /></button></li>
            </>
          ) : (
            <li><Link to="/login" className="icon-link" title="Login / Sign Up"><FaUser /></Link></li>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
