
const express = require("express");
const router = express.Router();

const displayUsers = require("../controllers/auth");
const allowAccess = require("../auth-middleware");

router.get("/login", allowAccess, displayUsers);

module.exports = router;