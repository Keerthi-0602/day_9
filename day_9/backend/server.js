// 1️⃣ Require modules and set up Express
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// 2️⃣ Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected ✅"))
  .catch(err => console.error("MongoDB connection error:", err));

// 3️⃣ Define Student schema & model
const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true }
});
const Student = mongoose.model("Student", studentSchema);

// 4️⃣ Add the POST route here
app.post("/students", async (req, res) => {
  const { name, age } = req.body;
  if (!name || !age) return res.status(400).json({ message: "Name and age required" });

  try {
    const newStudent = new Student({ name, age });
    await newStudent.save();
    res.json(newStudent);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 5️⃣ Other routes (GET, PUT, DELETE)
app.get("/students", async (req, res) => { ... });
app.put("/students/:id", async (req, res) => { ... });
app.delete("/students/:id", async (req, res) => { ... });

// 6️⃣ Start the server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
