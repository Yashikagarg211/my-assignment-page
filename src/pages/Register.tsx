import React from "react";
import Layout from "../components/Layout";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  return (
    <Layout>
      <div style={{ padding: "20px", marginTop: "20px" }}>
        <h2>Create your PopX account</h2>
        <form>
          <input type="text" placeholder="Full Name" style={styles.input} />
          <input type="text" placeholder="Phone number" style={styles.input} />
          <input type="email" placeholder="Email address" style={styles.input} />
          <input type="password" placeholder="Password" style={styles.input} />
          <input type="text" placeholder="Company name" style={styles.input} />

          <div style={{ margin: "15px 0" }}>
            <p>Are you an Agency?</p>
            <label><input type="radio" name="agency" /> Yes</label>
            <label style={{ marginLeft: "20px" }}>
              <input type="radio" name="agency" /> No
            </label>
          </div>

          <button 
            type="button" 
            onClick={() => navigate("/account")} 
            style={styles.primary}>
            Create Account
          </button>
        </form>
      </div>
    </Layout>
  );
};

const styles = {
  input: {
    display: "block",
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    border: "1px solid #ccc",
    borderRadius: "5px"
  },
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
  }
};

export default Register;
