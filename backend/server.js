const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let students = [];

/* 🔹 Add Student */
app.post("/add", (req, res) => {
  students.push(req.body);
  res.send("Student Added");
});

/* 🔹 Get All Students */
app.get("/students", (req, res) => {
  res.json(students);
});

/* 🔹 Delete Student */
app.delete("/delete/:id", (req, res) => {
  students = students.filter(s => s.id != req.params.id);
  res.send("Deleted");
});

/* 🔹 Update Student */
app.put("/update/:id", (req, res) => {
  students = students.map(s => {
    if (s.id == req.params.id) {
      return { ...s, name: req.body.name };
    }
    return s;
  });
  res.send("Updated");
});

/* 🔹 Start Server */
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});