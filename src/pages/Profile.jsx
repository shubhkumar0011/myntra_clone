import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FiUser, FiLogOut, FiEdit2 } from "react-icons/fi";
import "../styles/Profile.css";

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
      setEditData({
        name: userData.name || "",
        email: userData.email || "",
        phone: userData.phone || "",
        address: userData.address || "",
      });
    } else {
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const handleSaveProfile = () => {
    const updatedUser = { ...user, ...editData };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);
    setIsEditing(false);
    alert("Profile updated successfully!");
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  if (!user) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-header">
          <div className="profile-avatar">
            <FiUser size={48} />
          </div>
          <div className="profile-info">
            <h1>{user.name || "User"}</h1>
            <p>{user.email}</p>
          </div>
        </div>

        <div className="profile-content">
          {isEditing ? (
            <div className="edit-profile-form">
              <h2>Edit Profile</h2>

              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  value={editData.name}
                  onChange={handleInputChange}
                  placeholder="Enter your name"
                />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={editData.email}
                  onChange={handleInputChange}
                  placeholder="Enter your email"
                />
              </div>

              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={editData.phone}
                  onChange={handleInputChange}
                  placeholder="Enter your phone number"
                />
              </div>

              <div className="form-group">
                <label>Address</label>
                <textarea
                  name="address"
                  value={editData.address}
                  onChange={handleInputChange}
                  placeholder="Enter your address"
                />
              </div>

              <div className="form-buttons">
                <button className="btn-primary" onClick={handleSaveProfile}>
                  Save Changes
                </button>
                <button className="btn-secondary" onClick={() => setIsEditing(false)}>
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="profile-details">
              <div className="details-card">
                <div className="details-header">
                  <h2>Personal Information</h2>
                  <button
                    className="edit-btn"
                    onClick={() => setIsEditing(true)}
                  >
                    <FiEdit2 /> Edit
                  </button>
                </div>

                <div className="details-row">
                  <span className="label">Name:</span>
                  <span className="value">{user.name || "Not provided"}</span>
                </div>

                <div className="details-row">
                  <span className="label">Email:</span>
                  <span className="value">{user.email}</span>
                </div>

                <div className="details-row">
                  <span className="label">Phone:</span>
                  <span className="value">{user.phone || "Not provided"}</span>
                </div>

                <div className="details-row">
                  <span className="label">Address:</span>
                  <span className="value">{user.address || "Not provided"}</span>
                </div>
              </div>

              <div className="profile-actions">
                <Link to="/cart" className="action-link">
                  View Cart
                </Link>
                <Link to="/wishlist" className="action-link">
                  View Wishlist
                </Link>
                <Link to="/products" className="action-link">
                  Continue Shopping
                </Link>
              </div>
            </div>
          )}
        </div>

        <div className="profile-footer">
          <button className="logout-btn" onClick={handleLogout}>
            <FiLogOut /> Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
