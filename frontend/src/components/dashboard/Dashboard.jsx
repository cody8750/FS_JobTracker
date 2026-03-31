import JobForm from "../jobs/JobForm";
import JobList from "../jobs/JobList";

const Dashboard = () => {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <div className="grid md:grid-cols-2 gap-6">
        <JobForm />
        <JobList />
      </div>
    </div>
  );
};

export default Dashboard;