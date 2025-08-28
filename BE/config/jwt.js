const jwt = require("jsonwebtoken");

const generateJwtToken = (user) => {
  const payload = {
    _id: user._id,
    login_name: user.login_name,
    first_name: user.first_name,
    last_name: user.last_name,
    occuption: user.occupation,
    location: user.location,
    description: user.description,
  };
  const secret = process.env.JWT_SECRET;
  const options = {
    expiresIn: "1d",
  };

  return jwt.sign(payload, secret, options);
};

module.exports = generateJwtToken;
