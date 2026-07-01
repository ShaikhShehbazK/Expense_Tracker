const bcrypt = require("bcryptjs");
const { generateToken } = require("../jwt");
const User = require("../models/user");

exports.postRegister = async (req, res, next) => {
    const { name, email, password } = req.body;
    try{
        const user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ error: "User already exists" });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ name, email, password: hashedPassword });
        await newUser.save();
        res.status(201).json({ message: "User registered successfully" });
    }
    catch (err) {
        console.log("Error while registering user : ", err);
        res.status(500).json({ error: "Internal server error" });
    }
}

exports.postLogin = async (req, res, next) => {
  const email = req.body.email;
  const password = req.body.password;
  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res
        .status(404)
        .json({ message: "User not found or incorrect email" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(404).json({ message: "Incorrect Password" });
    }

    const payload = {
      id: user._id,
      email: user.email,
    };
    const token = generateToken(payload);
    res.json({ message: "login successfully", token });
  }
  catch (err) {
    console.log("Error while logging in : ", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

exports.postLogout = (req, res, next) => {
  res
    .status(200)
    .json({ message: "Token deleted on client. Logout successful." });
};
