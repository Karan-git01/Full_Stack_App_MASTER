import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const HomePage = () => {
  const [empData, setEmpData] = useState();
  const getAllData = async () => {
    try {
      const getPeople = await fetch(
        `${import.meta.env.VITE_BASE_URL}/user/getAllUsers`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      const res = await getPeople.json();
      setEmpData(res);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getAllData();
  }, []);
  return (
  <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-8">
    <div className="max-w-7xl mx-auto">

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-bold text-white">
            Employee Directory
          </h1>
          <p className="text-slate-400 mt-2">
            Manage and monitor all employees in one place
          </p>
        </div>

        <Link
          to="addemployee"
          className="mt-4 md:mt-0 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-white font-semibold shadow-lg hover:bg-blue-500 transition-all duration-300"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 4.5v15m7.5-7.5h-15"
            />
          </svg>

          Create Employee
        </Link>
      </div>

      {/* Table Card */}
      <div className="bg-slate-900/70 backdrop-blur-sm border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">

        <div className="px-6 py-5 border-b border-slate-800">
          <h2 className="text-xl font-semibold text-white">
            Employee Records
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-800 text-slate-200 uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Photo</th>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Title</th>
                <th className="px-6 py-4">Department</th>
                <th className="px-6 py-4">Role</th>
              </tr>
            </thead>

            <tbody>
              {empData?.data?.map((employee) => (
                <tr
                  key={employee._id}
                  className="border-b border-slate-800 hover:bg-slate-800/50 transition-all duration-200"
                >
                  <td className="px-6 py-4">
                    <img
                      src={employee.image}
                      alt={employee.name}
                      className="w-12 h-12 rounded-full bg-white border-2 border-slate-700"
                    />
                  </td>

                  <td className="px-6 py-4">
                    <div className="font-semibold text-white">
                      {employee.name}
                    </div>
                  </td>

                  <td className="px-6 py-4 text-slate-300">
                    {employee.email}
                  </td>

                  <td className="px-6 py-4 text-slate-300">
                    {employee.title}
                  </td>

                  <td className="px-6 py-4 text-slate-300">
                    {employee.department}
                  </td>

                  <td className="px-6 py-4">
                    <span className="inline-flex rounded-full bg-blue-600 px-3 py-1 text-xs font-medium text-white">
                      {employee.role}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {empData?.data?.length === 0 && (
          <div className="py-10 text-center text-slate-400">
            No Employees Found
          </div>
        )}
      </div>
    </div>
  </div>
);
};

export default HomePage;
