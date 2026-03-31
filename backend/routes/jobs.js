import express from "express";
import Job from "../models/job.js";
import auth from "../middlewares/auth.js";

const router = express.Router();

// CREATE JOB
router.post("/", auth, async (req, res) => {
  const job = await Job.create({ ...req.body, user: req.user });
  res.json(job);
});

// GET JOBS
router.get("/", auth, async (req, res) => {
  const jobs = await Job.find({ user: req.user });
  res.json(jobs);
});

// UPDATE JOB
router.put("/:id", auth, async (req, res) => {
  const job = await Job.findById(req.params.id);

  if (!job) return res.status(404).json({ msg: "Job not found" });

  if (job.user.toString() !== req.user)
    return res.status(401).json({ msg: "Not authorized" });

  const updated = await Job.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });

  res.json(updated);
});

// DELETE JOB
router.delete("/:id", auth, async (req, res) => {
  const job = await Job.findById(req.params.id);

  if (!job) return res.status(404).json({ msg: "Job not found" });

  if (job.user.toString() !== req.user)
    return res.status(401).json({ msg: "Not authorized" });

  await job.deleteOne();

  res.json({ msg: "Job deleted" });
});

export default router;