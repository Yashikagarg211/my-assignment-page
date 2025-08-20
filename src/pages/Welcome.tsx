import React from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";

const Welcome = () => {
  const navigate = useNavigate();
  return (
    <Layout>
      <div style={{ padding: "20px", marginTop: "70%" }}>
        <h2>Welcome to PopX</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
        <button 
          onClick={() => navigate("/register")} 
          style={styles.primary}>
          Create Account
        </button>
        <button 
          onClick={() => navigate("/login")} 
          style={styles.secondary}>
          Already Registered? Login
        </button>
      </div>
    </Layout>
  );
};

const styles = {
  primary: {
    width: "100%",
    padding: "12px",
    marginTop: "20px",
    background: "#7427F0",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    cursor: "pointer"
  },
  secondary: {
    width: "100%",
    padding: "12px",
    marginTop: "10px",
    background: "#D2B6F7",
    color: "#1f1f1f",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    cursor: "pointer"
  }
};

export default Welcome;
