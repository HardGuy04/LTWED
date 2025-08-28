import React from "react";
import { Outlet } from "react-router-dom";
import Box from "@mui/material/Box";

const LoginRegister = () => {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        padding: 2, // Thêm padding để tránh sát edge trên mobile
        backgroundColor: "#f5f5f5", // Optional: background color
      }}
    >
      <Box
        sx={{
          width: { xs: "100%", sm: 600, md: 800 }, // Responsive width
          maxWidth: "90vw", // Không vượt quá 90% viewport width
          // Bỏ height cố định để auto-resize theo content
          backgroundColor: "white",
          borderRadius: 2,
          boxShadow: 3,
          padding: 3,
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
};

export default LoginRegister;
