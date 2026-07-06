const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Express backend is running" });
});

app.post("/submit", (req, res) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: "Name and Email are required." });
    }
    console.log("Received submission -> Name:", name, "Email:", email);
    return res.status(200).json({ message: "Data submitted successfully", name, email });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("Express backend running on port " + PORT);
});
