const express = require("express");
const userAuthRouter = express.Router();
const userAuth = require("../controllers/userAuthController");

userAuthRouter.post("/register", userAuth.postRegister);
userAuthRouter.post("/login", userAuth.postLogin);
userAuthRouter.post("/logout", userAuth.postLogout);

module.exports = userAuthRouter;
