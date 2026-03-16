import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CmpLogin = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    usertype: "admin", // Default role set as admin
  });
  const [error, setError] = useState(""); // For error messages
  const [loading, setLoading] = useState(false); // <-- Add this line
  const navigate = useNavigate();

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle form submission
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
  
    try {
      const response = await fetch("http://localhost/sales/get_login.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: formData.username,
          password: formData.password,
          usertype: formData.usertype, // Include the role in the request
        }),
      });
  
      const loginData = await response.json();
  
      if (loginData.Status === "true") {
        if (loginData.user.usertype === "Admin") {
          alert("Welcome, Admin!");
          navigate("/admin");
        } else if (loginData.user.usertype === "user") {
          alert("Welcome, User!");
          navigate("/userdashboard");
        }
      } else {
        setError(loginData.Message || "Invalid credentials!");
      }
    } catch (error) {
      console.error("Login Error:", error);
      setError("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };
  

  return (
    <div
      style={{
        backgroundImage: '',
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          maxWidth: "400px",
          padding: "20px",
          width: "30%",
          backgroundColor: "rgba(255, 255, 255, 0.0)",
          borderRadius: "8px",
          boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
        }}
      >
        <h1 style={{ textAlign: "center", color: "white" }}>Login</h1>
        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px", color: "white", fontWeight: 'bold' }}>Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter your username"
              required
              style={{
                width: "100%",
                padding: "8px",  // Corrected padding duplication
                borderRadius: "4px",
                border: "1px solid #ccc",
              }}
            />
          </div>
          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px", color: "white", fontWeight: 'bold' }}>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              style={{
                width: "100%",
                padding: "8px",  // Corrected padding duplication
                borderRadius: "4px",
                border: "1px solid #ccc",
              }}
            />
          </div>
          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px", color: "white", fontWeight: 'bold' }}>Role</label>
            <select
              name="usertype"
              value={formData.usertype}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "8px",  // Corrected padding duplication
                borderRadius: "4px",
                border: "1px solid #ccc",
              }}
            >
              <option value="admin">Admin</option>
              <option value="user">User</option>
            </select>
          </div>
          {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "10px",
              backgroundColor: "#007BFF",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default CmpLogin;