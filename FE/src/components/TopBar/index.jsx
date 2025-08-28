import React from "react";
import { AppBar, Toolbar, Typography } from "@mui/material";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import models from "../../modelData/models";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";

import "./styles.css";

/**
 * Define TopBar, a React component of Project 4.
 */
function TopBar({ user, onLogin }) {
  const location = useLocation();
  const { userId } = useParams();
  const navigate = useNavigate();
  const handleClick = () => {
    if (onLogin) {
      onLogin(null);
      localStorage.removeItem("token");
      navigate("/login");
    }
  };

  const handleUploadClick = () => {
    if (user) {
      navigate("/upload");
    }
  };
  const handlehi = () => {
    navigate("/edit");
  };
  const getContentName = () => {
    if (location.pathname.startsWith("/photos/") && userId) {
      const user = models.userModel(userId);
      return `Photos of ${user.first_name} ${user.last_name}`;
    }
    if (location.pathname.startsWith("/users/") && userId) {
      const user = models.userModel(userId);
      return `${user.first_name} ${user.last_name}`;
    }
    return "Photo Sharing App";
  };

  return (
    <AppBar className="topbar-appBar" position="fixed">
      <Toolbar className="topbar-toolbar">
        {user && <button onClick={handlehi}>Hi {user.first_name}</button>}
        <Box sx={{ flexGrow: 1 }}></Box>
        <Typography variant="h6" className="topbar-context">
          {getContentName()}
        </Typography>
        {user && (
          <Button variant="contained" onClick={handleUploadClick}>
            Upload
          </Button>
        )}
        {user && (
          <Button onClick={handleClick} variant="contained">
            Logout
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;
