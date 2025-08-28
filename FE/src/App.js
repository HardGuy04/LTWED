import "./App.css";
import React from "react";
import { Grid, Typography, Paper } from "@mui/material";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import TopBar from "./components/TopBar";
import UserDetail from "./components/UserDetail";
import UserList from "./components/UserList";
import UserPhotos from "./components/UserPhotos";
import LoginRegister from "./components/LoginRegister";
import { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import ProtectedRoute from "./ProtectedRoute";
import Upload from "./components/Upload";
import Edit from "./components/edit";
import edit from "./components/edit";

const App = (props) => {
  const [user, setUser] = useState(null);

  return (
    <Router>
      <div>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TopBar user={user} onLogin={setUser} />
          </Grid>

          <div className="main-topbar-buffer" />
          <Grid item sm={3}>
            <Paper className="main-grid-item">
              {user ? <UserList /> : <div>Please login to see users</div>}
            </Paper>
          </Grid>
          <Grid item sm={9}>
            <Paper className="main-grid-item">
              <Routes>
                {/* Public Routes */}
                <Route path="/login" element={<LoginRegister />}>
                  <Route index element={<Login onLogin={setUser} />} />
                  <Route path="register" element={<Register user={user} />} />
                </Route>

                {/* Protected Routes - Tất cả routes trong này cần login */}
                <Route element={<ProtectedRoute user={user} />}>
                  <Route path="/edit" element={<Edit onLogin={edit} />} />
                  <Route path="/users/:userId" element={<UserDetail />} />
                  <Route
                    path="/photos/:userId"
                    element={<UserPhotos user={user} />}
                  />
                  <Route path="/users" element={<UserList />} />
                  <Route path="/" element={<UserList />} />
                  <Route path="/upload" element={<Upload user={user} />} />
                </Route>
              </Routes>
            </Paper>
          </Grid>
        </Grid>
      </div>
    </Router>
  );
};

export default App;
