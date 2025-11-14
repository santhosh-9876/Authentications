import React from 'react'
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Home = () => {

  const navigate = useNavigate();

  const username = localStorage.getItem("username");
  const accessToken = localStorage.getItem("access_token");
  const refreshToken = localStorage.getItem("refresh_token");

  const isAuthenticated = !!accessToken;

  // 🔥 LOGOUT FUNCTION WITH TOKEN BLACKLIST
  const handleLogout = async () => {
    try {
      // Call Django logout API
      await axios.post(
        "http://127.0.0.1:8000/auth/logout/", 
        { refresh: refreshToken },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,   // authentication
          }
        }
      );
    } catch (error) {
      console.log("Logout error:", error.response?.data);
    }

    // Always clear localStorage on logout
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("username");

    // Redirect to login
    navigate("/login");
  };


  // If not authenticated → show restricted message
  if (!isAuthenticated) {
    return (
      <div>
        <h2>You are not authenticated.</h2>
        <button onClick={() => navigate("/login")}>Go to Login</button>
      </div>
    );
  }

  return (
    <div>
      <h2>Home</h2>
      <h3>Welcome, {username}! 🎉</h3>
      <p>Your access token is active ✔</p>

      {/* LOGOUT BUTTON */}
      <button 
        onClick={handleLogout}
        style={{
          marginTop: "20px",
          padding: "10px 15px",
          backgroundColor: "red",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default Home;
