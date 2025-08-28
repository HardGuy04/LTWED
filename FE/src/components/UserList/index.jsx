import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { List, ListItem, ListItemText, Typography } from "@mui/material";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

/**
 * Define UserList, a React component of Project 4.
 */
function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true); // Start as true
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      setError(null);

      try {
        // Use a relative URL if possible, or keep your absolute URL for deployment
        const data = await fetchModel(
          "https://t7xwp2-8080.csb.app/api/user/list"
        );
        if (data) {
          setUsers(data);
        } else {
          setError("Failed to fetch data");
        }
      } catch (e) {
        setError("Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return (
      <div className="user-list">
        <Typography>Loading users...</Typography>
      </div>
    );
  }

  if (error) {
    return (
      <div className="user-list">
        <Typography color="error">{error}</Typography>
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="user-list">
        <Typography>No users found.</Typography>
      </div>
    );
  }

  return (
    <div className="user-list">
      <List>
        {users.map((user) => (
          <ListItem
            button
            key={user._id}
            component={Link}
            to={`/users/${user._id}`}
            className="user-list-item"
          >
            <ListItemText
              primary={`${user.first_name} ${user.last_name}`}
              className="user-list-text"
            />
          </ListItem>
        ))}
      </List>
    </div>
  );
}

export default UserList;
