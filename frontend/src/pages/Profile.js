import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

const Profile = () => {
  const { user, logout } = useAuth();

  if (!user) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-card">
          <h1>Profile</h1>
          
          <div className="profile-info">
            <div className="profile-field">
              <label>Name:</label>
              <p>{user.name}</p>
            </div>
            
            <div className="profile-field">
              <label>Email:</label>
              <p>{user.email}</p>
            </div>
            
            <div className="profile-field">
              <label>Member Since:</label>
              <p>{new Date(user.createdAt || Date.now()).toLocaleDateString()}</p>
            </div>
          </div>
          
          <div className="profile-actions">
            <button className="btn-secondary">Edit Profile</button>
            <button className="btn-danger" onClick={logout}>Logout</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
