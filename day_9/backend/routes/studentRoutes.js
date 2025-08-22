const express = require("express");
const Student = require("../models/Student");
const router = express.Router();

// All
router.get("/", async (req, res) => {
  try { res.json(await Student.find()); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

// One by id
router.get("/:id", async (req, res) => {
  try {
    const s = await Student.findById(req.params.id);
    if (!s) return res.status(404).json({ error: "Not found" });
    res.json(s);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

// Create
router.post("/", async (req, res) => {
  try {
    const s = await Student.create(req.body);
    res.status(201).json(s);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

// Update
router.put("/:id", async (req, res) => {
  try {
    const s = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!s) return res.status(404).json({ error: "Not found" });
    res.json(s);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

// Delete
router.delete("/:id", async (req, res) => {
  try {
    const s = await Student.findByIdAndDelete(req.params.id);
    if (!s) return res.status(404).json({ error: "Not found" });
    res.json({ message: "Deleted" });
  } catch (e) { res.status(400).json({ error: e.message }); }
});

module.exports = router;
