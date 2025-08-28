import React from "react";
import { AppBar, Toolbar, Typography } from "@mui/material";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
function edit({ onLogin }) {
  const [login, setlogin] = useState();
  const [password, setpassword] = useState();
  function handleapi() {
    try {
      const res = fetch("https://t7xwp2-8080.csb.app/edit", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ login, password }),
      });
      const data = res.json();
      if ((data.code = "success")) {
        console.log("cap ");
      }
    } catch (err) {
      console.log("loi", err);
    }
  }
  return (
    <div>
      <input
        type="text"
        placeholder="login_name"
        onChange={(e) => setlogin(e.target.value)}
      />
      <br />
      <input
        type="password"
        placeholder="password"
        onChange={(e) => setpassword(e.target.value)}
      />
      <br />
      <button>edit</button>
    </div>
  );
}
export default edit;
