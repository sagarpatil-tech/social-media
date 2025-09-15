const { registercontroler, Logincontroler} = require("../controler/user.controler")
const express = require("express");
const router = express.Router();

// Post/register
router.post("/register",registercontroler);
// Post/login
router.post("/login", Logincontroler );


module.exports = router;