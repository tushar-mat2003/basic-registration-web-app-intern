import { useState } from "react";
import axios from "axios";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", role: "intern" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/applicants", form);
      alert("Submitted Successfully!");
      setForm({ name: "", email: "", phone: "", role: "intern" });
    } catch (err) {
      alert("Submission Failed!");
      console.error(err);
    }
  };

  return (
    <div style={{
      backgroundColor: "#f8b75d",
      height: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "Arial, sans-serif",
    }}>
      <form onSubmit={handleSubmit} style={{
        backgroundColor: "#fff",
        padding: "30px",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
        display: "flex",
        flexDirection: "column",
        gap: "15px",
        minWidth: "300px"
      }}>
        <h2 style={{ textAlign: "center", color: "#333" }}>Register</h2>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
          style={{ padding: "10px", fontSize: "16px" }}
        />
        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
          style={{ padding: "10px", fontSize: "16px" }}
        />
        <input
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          required
          style={{ padding: "10px", fontSize: "16px" }}
        />
        <select
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
          style={{ padding: "10px", fontSize: "16px" }}
        >
          <option value="intern">Intern</option>
          <option value="volunteer">Volunteer</option>
        </select>
        <button type="submit" style={{
          padding: "10px",
          fontSize: "16px",
          backgroundColor: "#f57c00",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}>
          Submit
        </button>
      </form>
    </div>
  );
}
