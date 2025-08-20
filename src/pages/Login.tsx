import React from "react";
import Layout from "../components/Layout";

const Login = () => {
  return (
    <Layout>
      <div style={{ padding: "20px", marginTop: "40px" }}>
        <h2>Signin to your PopX account</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
        <input type="email" placeholder="Enter email address" style={styles.input}/>
        <input type="password" placeholder="Enter password" style={styles.input}/>
        <button style={styles.disabled}>Login</button>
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
  disabled: {
    width: "100%",
    padding: "12px",
    marginTop: "20px",
    background: "#ccc",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    cursor: "not-allowed"
  }
};

export default Login;
