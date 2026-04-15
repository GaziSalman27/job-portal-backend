const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

app.use("/api/jobs", require("./routes/jobRoutes"));

// MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/jobPortal")
.then(()=> console.log("DB Connected"))
.catch(err => console.log(err));

// Test route
app.get("/", (req, res) => {
  res.send("Job Portal API Running...");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});