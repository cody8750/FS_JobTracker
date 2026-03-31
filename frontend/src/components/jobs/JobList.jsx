import { useEffect, useState } from "react";
import API from "../../config/api";

const JobList = () => {
  const [jobs, setJobs] = useState([]);

  const fetchJobs = async () => {
    const res = await API.get("/jobs");
    setJobs(res.data);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const deleteJob = async (id) => {
    await API.delete(`/jobs/${id}`);
    fetchJobs();
  };

  const updateStatus = async (id, status) => {
    await API.put(`/jobs/${id}`, { status });
    fetchJobs();
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-bold mb-3">Jobs</h2>

      {jobs.map((job) => (
        <div
          key={job._id}
          className="border p-3 mb-2 rounded flex justify-between items-center"
        >
          <div>
            <p className="font-semibold">
              {job.title} - {job.company}
            </p>

            <select
              value={job.status}
              onChange={(e) =>
                updateStatus(job._id, e.target.value)
              }
              className="border p-1 rounded mt-1"
            >
              <option value="applied">Applied</option>
              <option value="interview">Interview</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          <button
            onClick={() => deleteJob(job._id)}
            className="bg-red-500 text-white px-2 py-1 rounded"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default JobList;