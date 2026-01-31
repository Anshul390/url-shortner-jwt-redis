const jwt = require("jsonwebtoken");

const SECRET = process.env.JWT_SECRET || "jwtsecret";

function generateToken(user) {
  return jwt.sign(
    {
      id: user._id,
      email: user.email,
    },
    SECRET,
    { expiresIn: "1h" }
  );
}

function verifyToken(token) {
  return jwt.verify(token, SECRET);
}

module.exports = {
  generateToken,
  verifyToken,
};
