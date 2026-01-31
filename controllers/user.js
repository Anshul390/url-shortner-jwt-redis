const bcrypt = require("bcrypt");
const { generateToken } = require("../service/auth");
const User = require("../models/user");

async function handleUserSignup(req, res) {
  const { name, email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  await User.create({
    name,
    email,
    password: hashedPassword,
  });

  return res.redirect("/");
}




async function handleUserLogin(req, res) {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.render("login", { error: "Invalid credentials" });
  }
console.log("PASSWORD FROM DB:", user.password);

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.render("login", { error: "Invalid credentials" });
  }

  const token = generateToken(user);

  res.cookie("token", token, {
    httpOnly: true,
    path: "/", // VERY IMPORTANT
  });

  return res.redirect("/");
}

module.exports = {
  handleUserSignup,
  handleUserLogin,
};

