const express = require("express");
const router = express.Router();

const { registerUser, getAllUsers, getUserByID, LoginUser, updateUser, deleteUser } = require("../Controller/AuthController");
const authMiddelware = require("../Middleware/authMiddleware")

router.post("/register", registerUser);
router.post("/login", LoginUser);

router.get("/", authMiddelware, getAllUsers);
router.get("/:id", authMiddelware, getUserByID);

router.put("/:id", authMiddelware, updateUser);

router.delete("/:id", deleteUser);

module.exports = router;