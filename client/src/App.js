import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Admin from "./pages/Admin";

function App() {
  return (
    <BrowserRouter>
      <nav style={{
        backgroundColor: "#f57c00",
        padding: "12px",
        display: "flex",
        justifyContent: "center",
        gap: "20px"
      }}>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/register" style={linkStyle}>Register</Link>
        <Link to="/admin" style={linkStyle}>Admin</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>

      {/* Footer */}
      <footer style={{
        backgroundColor: "#f57c00",
        color: "#fff",
        padding: "10px",
        textAlign: "center",
        position: "fixed",
        bottom: 0,
        width: "100%",
        fontSize: "14px",
        fontWeight: "bold"
      }}>
        © 2025 Tushar Mathur. All rights reserved.
      </footer>
    </BrowserRouter>
  );
}

const linkStyle = {
  color: "#fff",
  textDecoration: "none",
  fontWeight: "bold",
  fontSize: "16px"
};

export default App;
