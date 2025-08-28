import React from "react";
import TextField from "@mui/material/TextField";
import { useForm } from "react-hook-form";
import Typography from "@mui/material/Typography";
import { Box, Button } from "@mui/material";
import Stack from "@mui/material/Stack";
import { Navigate, useNavigate } from "react-router-dom";
import { useState } from "react";

const Register = ({ user }) => {
  if (user) {
    return <Navigate to={`/users/${user._id}`} />;
  }

  const [error, setError] = useState();
  const navigate = useNavigate();

  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await fetch(
        "https://t7xwp2-8080.csb.app/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      if (response.ok) {
        navigate("/login");
      }
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Stack direction="row">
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
            label="password"
            type="password"
            variant="outlined"
            {...register("password", { required: "Password cannot be blank" })}
          />
          {errors.password && (
            <Typography>{errors.password.message}</Typography>
          )}
        </Stack>

        <Stack direction="row">
          <TextField
            label="First name"
            variant="outlined"
            {...register("first_name", {
              required: "First name cannot be blank",
            })}
          />
          {errors.first_name && (
            <Typography>{errors.first_name.message}</Typography>
          )}

          <TextField
            label="Last name"
            variant="outlined"
            {...register("last_name", {
              required: "Last name cannot be blank",
            })}
          />
          {errors.last_name && (
            <Typography>{errors.last_name.message}</Typography>
          )}
        </Stack>

        <Stack direction="row">
          <TextField
            label="Location"
            variant="outlined"
            {...register("location", { required: "Location cannot be blank" })}
          />
          {errors.location && (
            <Typography>{errors.location.message}</Typography>
          )}

          <TextField
            label="Occupation"
            variant="outlined"
            {...register("occupation", {
              required: "Occupation cannot be blank",
            })}
          />
          {errors.occupation && (
            <Typography>{errors.occupation.message}</Typography>
          )}
        </Stack>

        <Stack direction="row">
          <TextField
            label="Description"
            variant="outlined"
            fullWidth
            {...register("description", {
              required: "Description cannot be blank",
            })}
          />
          {errors.description && (
            <Typography>{errors.description.message}</Typography>
          )}
        </Stack>
        <Box
          alignItems="center"
          textAlign="center"
          m={5}
          sx={{ display: "flex", gap: 2 }}
        >
          <Button variant="contained" onClick={() => navigate(-1)}>
            Back
          </Button>
          <Button variant="contained" type="submit">
            Register
          </Button>
        </Box>
      </form>
      {error && <Typography>{error}</Typography>}
    </>
  );
};

export default Register;
