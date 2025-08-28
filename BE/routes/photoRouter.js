const express = require("express");
const Photo = require("../db/photoModel");
const mongoose = require("mongoose");
const router = express.Router();
const User = require("../db/userModel");
const authenticateToken = require("../middlewares/auth");
const path = require("path");

const validateUserId = (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid user id format");
  }
};

const fetchUserPhotos = async (userId) => {
  return Photo.find(
    { user_id: userId },
    "_id user_id file_name date_time comments"
  );
};

const processComment = async (comment) => {
  const user = await User.findById(comment.user_id, "_id first_name last_name");

  return {
    _id: comment._id,
    comment: comment.comment,
    date_time: comment.date_time,
    user: user
      ? {
          _id: user._id,
          first_name: user.first_name,
          last_name: user.last_name,
        }
      : null,
  };
};

const processPhotoComments = async (comments = []) => {
  const result = [];
  for (const comment of comments) {
    const processed = await processComment(comment);
    result.push(processed);
  }

  return result;
};

const processPhoto = async (photo) => {
  const processedComments = await processPhotoComments(photo.comments);

  return {
    _id: photo._id,
    user_id: photo.user_id,
    file_name: photo.file_name,
    date_time: photo.date_time,
    comments: processedComments,
  };
};

router.get("/photosOfUsers/:id", async (req, res) => {
  const { id } = req.params;

  try {
    validateUserId(id);

    const photos = await fetchUserPhotos(id);
    const photosWithComments = [];
    for (const photo of photos) {
      const processed = await processPhoto(photo);
      photosWithComments.push(processed);
    }

    return res.send(photosWithComments);
  } catch (e) {
    console.log(e);
    return res.status(500).send({ error: e.message });
  }
});

router.post("/upload", authenticateToken, async (req, res) => {
  try {
    if (!req.files || !req.files.image) {
      return res.status(400).json({ message: "Bad request" });
    }

    const image = req.files.image;
    const fileName = "image-" + Date.now() + path.extname(image.name);
    const uploadPath = path.join(__dirname, "../public/images", fileName);
    await image.mv(uploadPath);
    const photo = new Photo({
      file_name: fileName,
      date_time: new Date(),
      user_id: req.user._id,
    });
    const newPhoto = await photo.save();
    return res.status(200).json({
      success: true,
      message: "Photo uploaded successfully",
      data: {
        id: newPhoto._id,
        file_name: newPhoto.file_name,
        date_time: newPhoto.date_time,
        user_id: req.user._id,
      },
    });
  } catch (e) {
    return res.status(500).json({ message: "Error" });
  }
});

module.exports = router;
