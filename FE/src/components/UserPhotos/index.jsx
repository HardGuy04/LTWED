import React, { useState, useEffect, useRef } from "react";
import {
  Typography,
  Card,
  CardMedia,
  CardContent,
  TextField,
  Box,
  Button,
} from "@mui/material";
import { useParams, Link } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";
import "./styles.css";

/**
 * Define UserPhotos, a React component of Project 4.
 */
function UserPhotos({ user }) {
  const { userId } = useParams();
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const commentRef = useRef({});
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const fetchPhotos = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchModel(
          `https://t7xwp2-8080.csb.app/api/photo/photosOfUsers/${userId}`
        );
        if (data) {
          setPhotos(data);
        } else {
          setError("No photos found for this user.");
        }
      } catch (err) {
        setError("Error loading user photos.");
      } finally {
        setLoading(false);
      }
    };
    fetchPhotos();
  }, [userId, success]);

  const handleCommentClick = async (photo_id) => {
    const comment = commentRef.current[photo_id].value;
    if (comment) {
      try {
        const response = await fetch(
          `https://t7xwp2-8080.csb.app/api/comment/commentsOfPhoto/${photo_id}`,
          {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              comment: comment,
              user_id: user._id,
            }),
          }
        );

        if (response.ok) {
          commentRef.current[photo_id].value = "";
          setSuccess(true);
        }
      } catch (e) {
        alert("Failed to comment");
      }
    }
  };

  if (loading) {
    return (
      <div className="user-photos-container">
        <Typography>Loading photos...</Typography>
      </div>
    );
  }

  if (error) {
    return (
      <div className="user-photos-container">
        <Typography color="error">{error}</Typography>
      </div>
    );
  }

  return (
    <div className="user-photos-container">
      {photos.map((photo) => (
        <Card key={photo._id} className="user-photo-card">
          <CardMedia
            component="img"
            image={`https://2jxtdj-8080.csb.app/images/${photo.file_name}`}
            alt={photo._id}
            className="user-photo-image"
          />
          <CardContent className="user-photo-content">
            <Typography variant="subtitle2">
              Posted on: {new Date(photo.date_time).toLocaleString()}
            </Typography>
            <TextField
              label="New comment"
              inputRef={(el) => (commentRef.current[photo._id] = el)}
            />

            <Button
              onClick={() => {
                handleCommentClick(photo._id);
              }}
              variant="contained"
            >
              Comment
            </Button>
            {photo.comments?.map((comment) => (
              <div key={comment._id} className="user-photo-comment">
                <Typography className="user-photo-comment-text">
                  <Link
                    to={`/users/${comment.user._id}`}
                    className="user-photo-comment-link"
                  >
                    {`${comment.user.first_name} ${comment.user.last_name}`}
                  </Link>
                  {` (${new Date(comment.date_time).toLocaleString()}): `}
                  {comment.comment}
                </Typography>
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default UserPhotos;
