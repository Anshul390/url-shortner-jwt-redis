const { verifyToken } = require("../service/auth");

function restrictToLoggedInUser(req, res, next) {
  const token = req.cookies?.token;

  if (!token) {
    return res.redirect("/user/login");
  }

  try {
    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  } catch (err) {
    return res.redirect("/user/login");
  }
}

function checkAuth(req, res, next) {
  const token = req.cookies?.token;

  if (token) {
    try {
      req.user = verifyToken(token);
    } catch {
      req.user = null;
    }
  }
  next();
}

module.exports = {
  restrictToLoggedInUser,
  checkAuth,
};
