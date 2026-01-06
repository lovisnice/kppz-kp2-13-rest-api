const express = require("express");
const products = require("../data/products");
const { authenticateToken } = require("../middleware/auth");

const router = express.Router();

// Public list with filters
router.get("/", (req, res) => {
  const data = products.getAll(req.query || {});
  res.json(data);
});

router.get("/:id", (req, res) => {
  const p = products.findById(req.params.id);
  if (!p) return res.status(404).json({ error: "Product not found" });
  res.json(p);
});

// Protected: create
router.post("/", authenticateToken, (req, res) => {
  const { name, price } = req.body || {};
  if (!name || price === undefined) {
    return res.status(400).json({ error: "name and price are required" });
  }

  const created = products.create({
    ...req.body,
    createdBy: req.user.id
  });

  res.status(201).json(created);
});

// Protected: update (owner or admin)
router.put("/:id", authenticateToken, (req, res) => {
  const existing = products.findById(req.params.id);
  if (!existing) return res.status(404).json({ error: "Product not found" });

  const isOwner = existing.createdBy === req.user.id;
  const isAdmin = req.user.role === "admin";

  if (!isOwner && !isAdmin) {
    return res.status(403).json({ error: "No permission" });
  }

  const updated = products.update(req.params.id, req.body || {});
  res.json(updated);
});

// Protected: delete (owner or admin)
router.delete("/:id", authenticateToken, (req, res) => {
  const existing = products.findById(req.params.id);
  if (!existing) return res.status(404).json({ error: "Product not found" });

  const isOwner = existing.createdBy === req.user.id;
  const isAdmin = req.user.role === "admin";

  if (!isOwner && !isAdmin) {
    return res.status(403).json({ error: "No permission" });
  }

  const ok = products.remove(req.params.id);
  res.json({ deleted: ok });
});

// Protected: my products
router.get("/user/my-products", authenticateToken, (req, res) => {
  const mine = products.getByUser(req.user.id);
  res.json({ items: mine });
});

module.exports = router;
