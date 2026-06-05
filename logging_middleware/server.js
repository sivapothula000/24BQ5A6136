const express = require("express");
const Log = require("./logger");
const app = express();
app.use(express.json());
let students = [];

app.get("/students", async (req, res) => {
  await Log("backend", "info", "route", "GET /students called");
  res.json(students);
});

app.post("/students", async (req, res) => {
  await Log("backend", "info", "route", "POST /students called");
  students.push(req.body);
  await Log("backend", "info", "service", "Student added successfully");
  res.json({
    message: "Student Added",
  });
});

app.delete("/students/:id", async (req, res) => {
  await Log("backend", "warn", "route", `DELETE student ${req.params.id}`);
  res.json({
    message: "Student Deleted",
  });
});

app.post("/login", async (req, res) => {
  try {
    if (!req.body.email) {
      await Log("backend", "error", "handler", "Email field missing");
      return res.status(400).json({
        message: "Email Required",
      });
    }
  } catch (err) {
    await Log("backend", "fatal", "handler", err.message);
  }
});

app.listen(3000, async () => {
  await Log("backend", "info", "service", "Server started");
  console.log("Server Running");
});
