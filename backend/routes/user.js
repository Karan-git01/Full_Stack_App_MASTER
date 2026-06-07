const express = require("express");
const router = express.Router();

const { createUser } = require("../controller/createUser");
const { getUsers } = require("../controller/getUsers");


router.post("/createUser", createUser);
router.get("/getAllUsers", getUsers);


module.exports = router;