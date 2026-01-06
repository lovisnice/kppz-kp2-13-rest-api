const express = require("express");
const users = require("../data/users");
const { authenticateToken, requireAdmin } = require("../middleware/auth");

const router = express.Router();

router.post("/register", (req, res) => {
  const { username, email, password } = req.body || {};

  if (!username || !email || !password) {
    return res.status(400).json({ error: "username, email, password are required" });
  }

  if (users.findByEmail(email)) {
    return res.status(409).json({ error: "Email already exists" });
  }

  const user = users.create({ username, email, password });
  const token = users.generateToken(user.id);
  users.saveToken(user.id, token);

  res.status(201).json({ user: users.sanitizeUser(user), token });
});

router.post("/login", (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: "email and password are required" });
  }

  const user = users.findByEmail(email);
  if (!user || !users.checkPassword(user, password)) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  const token = users.generateToken(user.id);
  users.saveToken(user.id, token);

  res.json({ token });
});

router.get("/profile", authenticateToken, (req, res) => {
  res.json({ user: req.user });
});

router.get("/users", authenticateToken, requireAdmin, (req, res) => {
  res.json({ users: users.getAll() });
});

module.exports = router;
