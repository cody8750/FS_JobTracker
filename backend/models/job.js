import mongoose from "mongoose";

const jobSchema = new mongoose.Schema({
  title: String,
  company: String,
  status: {
    type: String,
    enum: ["applied", "interview", "rejected"],
    default: "applied",
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
});

export default mongoose.model("Job", jobSchema);