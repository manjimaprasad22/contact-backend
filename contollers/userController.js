const asyncHandler = require("express-async-handler");
const User = require("../model/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
// desc register user
// route POST /api/user/register
// access public
const register = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    res.status(400);
    throw new Error("All fields are mandatory!");
  }
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    res.status(400);
    throw new Error("User already registered!");
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({
    username: req.body.username,
    email: req.body.email,
    password: hashedPassword,
  });
  if (user) {
    res.status(201).json({
      message: "User registered successfully",
      data: { _id: user.id, email: user.email, username: user.username },
    });
  } else {
    res.status(400);
    throw new Error("User data is not valid");
  }
});
//desc login user
//route POST /api/user/login
//access public
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400);
    throw new Error("All fields are mandatory!");
  }
  const user = await User.findOne({ email });
  if (user && (await bcrypt.compare(password, user.password))) {
    const token = jwt.sign(
      {
        userId: user.id,
        email: user.email,
      },
      process.env.SECRET_KEY,
      { expiresIn: "24h" }
    );
    res
      .status(200)
      .json({
        message: "Login successful",
        accessToken: token,
        user: { _id: user.id, email: user.email, username: user.username },
      });
  } else {
    res.status(401);
    throw new Error("Invalid email or password");
  }
});
//desc current user
//route GET /api/user/current
//access private
const currentUser = asyncHandler(async (req, res) => {
    console.log(req);
    
    const user = await User.findById(req.user.userId).select("-password");
    if (!user) {
        res.status(404);
        throw new Error("User not found");
    }

  res.status(200).json({user});
});

module.exports = { register, login, currentUser };
