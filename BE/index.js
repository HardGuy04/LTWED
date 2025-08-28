require("dotenv").config();
const express = require("express");
const app = express();
const fileUpload = require("express-fileupload");
const cors = require("cors");
const dbConnect = require("./db/dbConnect");
const dbLoad = require("./db/dbLoad");
const UserRouter = require("./routes/UserRouter");
const PhotoRouter = require("./routes/photoRouter");
const AuthRouter = require("./routes/AuthRouter");
const CommentRouter = require("./routes/CommentRouter");
dbConnect();
app.use(cors());
app.use(fileUpload());
app.use(express.json());
app.use("/api/user", UserRouter);
app.use("/api/photo", PhotoRouter);
app.use("/auth", AuthRouter);
app.use(express.static("public"));
app.use("/api/comment", CommentRouter);

app.get("/", (request, response) => {
  response.send({ message: "Hello from photo-sharing app API!" });
});

app.listen(8080, () => {
  console.log("server listening on port 8080");
});
