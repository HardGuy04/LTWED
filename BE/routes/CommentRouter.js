const express = require("express");
const router = express.Router();
const Photo = require("../db/photoModel");

router.patch("/commentsOfPhoto/:photo_id", async (req, res) => {
  try {
    const photo_id = req.params.photo_id;
    const { comment, user_id } = req.body;

    if (!comment || !user_id) {
      return res.status(400).json({ message: "Bad request." });
    }

    const newComment = {
      comment,
      user_id,
      date_time: new Date(),
    };

    const updatedPhoto = await Photo.findByIdAndUpdate(
      photo_id,
      { $push: { comments: newComment } },
      { new: true }
    );

    if (!updatedPhoto) {
      return res.status(404).json({ message: "Photo not found" });
    }

    return res.status(200).json(updatedPhoto);
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});

module.exports = router;
