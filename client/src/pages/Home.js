import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{
      backgroundColor: "#f8b75d",
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "Arial, sans-serif",
      color: "#333",
      textAlign: "center"
    }}>
      <h1 style={{ fontSize: "3rem", marginBottom: "10px" }}>Welcome to the Internship & Volunteer Portal</h1>
      <p style={{ fontSize: "1.2rem", marginBottom: "30px" }}>
        Register yourself or manage applicants easily!
      </p>
      <div style={{ display: "flex", gap: "20px" }}>
        <Link to="/register">
          <button style={buttonStyle}>Register</button>
        </Link>
        <Link to="/admin">
          <button style={buttonStyle}>Admin Panel</button>
        </Link>
      </div>
    </div>
  );
}

const buttonStyle = {
  padding: "12px 24px",
  fontSize: "16px",
  backgroundColor: "#f57c00",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer"
};
