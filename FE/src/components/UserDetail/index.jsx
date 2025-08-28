import React from "react";
import { useState, useEffect } from "react";
import "./styles.css";
import { useParams, Link } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";
import { Typography, Button, Card, CardContent } from "@mui/material";

/**
 * Define UserDetail, a React component of Project 4.
 */
function UserDetail() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    const fetchUserData = async () => {
      try {
        const data = await fetchModel(
          `https://t7xwp2-8080.csb.app/api/user/${userId}`
        );
        if (data) {
          setUser(data);
          setError(null);
        } else {
          setUser(null);
          setError("User Not Found");
        }
      } catch (e) {
        setUser(null);
        setError("Error loading user data");
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [userId]);

  if (loading) {
    return <Typography>Loading...</Typography>;
  }

  if (error || !user) {
    return <Typography color="error">Error!</Typography>;
  }

  return (
    <>
      <Card className="user-detail-card">
        <CardContent className="user-detail-content">
          <Typography
            variant="h4"
            className="user-detail-heading"
          >{`${user.first_name} ${user.last_name}`}</Typography>
          <Typography className="user-detail-text">
            Location: {user.location}
          </Typography>
          <Typography className="user-detail-text">
            Occupation: {user.occupation}
          </Typography>
          <Typography className="user-detail-text">
            Description: {user.description}
          </Typography>
          <Button
            component={Link}
            to={`/photos/${user["_id"]}`}
            variant="contained"
            color="primary"
            className="user-detail-button"
          >
            View photos
          </Button>
        </CardContent>
      </Card>
    </>
  );
}

export default UserDetail;
