import { useState } from "react";
import API from "../../config/api";

const JobForm = ({ fetchJobs }) => {
  const [job, setJob] = useState({
    title: "",
    company: "",
    status: "applied",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setJob({ ...job, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!job.title || !job.company) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);
      await API.post("/jobs", job);

      // Reset form
      setJob({
        title: "",
        company: "",
        status: "applied",
      });

      // Refresh job list
      if (fetchJobs) fetchJobs();

    } catch (err) {
      alert("Error adding job");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-md"
    >
      <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">
        Add Job
      </h2>

      {/* Title */}
      <input
        type="text"
        name="title"
        value={job.title}
        onChange={handleChange}
        placeholder="Job Title"
        className="w-full p-2 border rounded mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      {/* Company */}
      <input
        type="text"
        name="company"
        value={job.company}
        onChange={handleChange}
        placeholder="Company Name"
        className="w-full p-2 border rounded mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      {/* Status Dropdown */}
      <select
        name="status"
        value={job.status}
        onChange={handleChange}
        className="w-full p-2 border rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
      >
        <option value="applied">Applied</option>
        <option value="interview">Interview</option>
        <option value="rejected">Rejected</option>
      </select>

      {/* Button */}
      <button
        type="submit"
        disabled={loading}
        className={`w-full text-white p-2 rounded transition duration-200 ${
          loading
            ? "bg-gray-400"
            : "bg-green-500 hover:bg-green-600"
        }`}
      >
        {loading ? "Adding..." : "Add Job"}
      </button>
    </form>
  );
};

export default JobForm;