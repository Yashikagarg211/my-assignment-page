import React from "react";
import Layout from "../components/Layout";

const Account = () => {
  return (
    <Layout>
      <div style={{ padding: "20px", marginTop: "30px" }}>
        <h3>Account Settings</h3>
        <div style={{ display: "flex", alignItems: "center", marginTop: "20px" }}>
          <img 
            src="https://i.pravatar.cc/100" 
            alt="profile" 
            style={{ width: "60px", height: "60px", borderRadius: "50%", marginRight: "15px" }}
          />
          <div>
            <h4>Marry Doe</h4>
            <p>Marry@gmail.com</p>
          </div>
        </div>
        <p style={{ marginTop: "20px" }}>
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, 
          Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore 
          Magna Aliquyam Erat, Sed Diam
        </p>
      </div>
    </Layout>
  );
};

export default Account;
