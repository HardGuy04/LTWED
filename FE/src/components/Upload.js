import React from "react";
import { useState } from "react";
import { Button, TextField } from "@mui/material";
import { Typography } from "@mui/material";

const Upload = ({ user }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState();
  const [error, setError] = useState();

  const handleInputChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      console.log(file);
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleUpload = async () => {
    const token = localStorage.getItem("token");
    const formData = new FormData();
    formData.append("image", selectedFile);

    const response = await fetch(
      "https://t7xwp2-8080.csb.app/api/photo/upload",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      }
    );

    if (response.ok) {
      console.log("ok");
      setSelectedFile(null);
      setPreviewUrl(null);
    } else {
      setError("Error uploading image");
    }
  };
  return (
    <>
      <Button component="label" variant="contained">
        Choose image
        <input
          hidden
          type="file"
          accept="image/*"
          onChange={handleInputChange}
        />
      </Button>
      {selectedFile && <Typography>{selectedFile.name}</Typography>}

      {previewUrl && <img src={previewUrl} />}

      {selectedFile && <Button onClick={handleUpload}>Upload</Button>}

      {error && <Typography>{error}</Typography>}
    </>
  );
};

export default Upload;
