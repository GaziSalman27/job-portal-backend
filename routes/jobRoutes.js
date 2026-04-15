const router = require("express").Router();
const Job = require("../models/Job");

// Create Job
router.post("/", async (req, res) => {
  try {
    const job = new Job(req.body);
    const savedJob = await job.save();
    res.json(savedJob);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Get All Jobs
router.get("/", async (req, res) => {
  try {
    const jobs = await Job.find();
    res.json(jobs);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;

// Update Job
router.put("/:id", async (req, res) => {
  try {
    const updatedJob = await Job.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedJob);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Delete Job
router.delete("/:id", async (req, res) => {
  try {
    await Job.findByIdAndDelete(req.params.id);
    res.json("Job Deleted Successfully");
  } catch (err) {
    res.status(500).json(err);
  }
});