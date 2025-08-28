import React from "react";
import TextField from "@mui/material/TextField";
import { useForm } from "react-hook-form";
import Typography from "@mui/material/Typography";
import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";

const Login = ({ onLogin }) => {
  const navigate = useNavigate();
  const [error, setError] = useState();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleRegisterClick = () => {
    navigate("/login/register");
  };

  const onSubmit = async (data) => {
    const user = JSON.stringify(data);
    try {
      const response = await fetch("https://t7xwp2-8080.csb.app/auth/login", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: user,
      });
      if (response.ok) {
        const result = await response.json();
        const token = result.token;
        localStorage.setItem("token", token);
        if (onLogin) {
          onLogin(result.user);
        }
        navigate(`/users/${result.user._id}`);
      } else {
        setError("Invalid credential");
      }
    } catch (e) {
      setError("Login failed");
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Stack direction="row" alignItems="center" textAlign="center">
          <TextField
            label="Login name"
            variant="outlined"
            {...register("login_name", {
              required: "Login name cannot be blank",
            })}
          />
          {errors.login_name && (
            <Typography>{errors.login_name.message}</Typography>
          )}

          <TextField
            type="password"
            label="Password"
            variant="outlined"
            {...register("password", { required: "Password cannot be blank" })}
          />
          {errors.password && (
            <Typography>{errors.password.message}</Typography>
          )}
        </Stack>

        <Box alignItems="center" textAlign="center">
          <Button type="submit" variant="contained">
            Login
          </Button>
        </Box>
      </form>

      <Typography align="center">
        or{" "}
        <Button onClick={handleRegisterClick} variant="contained">
          Register
        </Button>
      </Typography>
      {error && <p>{error}</p>}
    </>
  );
};

export default Login;
