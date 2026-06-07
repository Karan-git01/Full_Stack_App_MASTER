import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

const EmployeeForm = () => {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const createEmployee = async (data) => {
  try {
    console.log("FORM DATA:", data);

    const savedUserResponse = await fetch(
      `${import.meta.env.VITE_BASE_URL}/user/createUser`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      }
    );

    const result = await savedUserResponse.json();

    console.log("API RESPONSE:", result);

    navigate("/");
  } catch (err) {
    console.log(err);
  }
};

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit(createEmployee)} className="space-y-5">
        {/* Name */}
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-semibold text-slate-200 mb-2"
          >
            Employee Name
          </label>

          <input
            type="text"
            placeholder="Enter Employee Name"
            className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition"
            {...register("name")}
          />
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-semibold text-slate-200 mb-2"
          >
            Employee Email
          </label>

          <input
            type="email"
            placeholder="Enter Employee Email"
            className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition"
            {...register("email")}
          />
        </div>

        {/* Title */}
        <div>
          <label
            htmlFor="title"
            className="block text-sm font-semibold text-slate-200 mb-2"
          >
            Employee Title
          </label>

          <input
            type="text"
            placeholder="Enter Employee Title"
            className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition"
            {...register("title")}
          />
        </div>

        {/* Department */}
        <div>
          <label
            htmlFor="department"
            className="block text-sm font-semibold text-slate-200 mb-2"
          >
            Employee Department
          </label>

          <input
            type="text"
            placeholder="Enter Employee Department"
            className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition"
            {...register("department")}
          />
        </div>

        {/* Role */}
        <div>
          <label
            htmlFor="role"
            className="block text-sm font-semibold text-slate-200 mb-2"
          >
            Employee Role
          </label>

          <input
            type="text"
            placeholder="Enter Employee Role"
            className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition"
            {...register("role")}
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-3 text-white font-semibold shadow-lg hover:scale-[1.02] hover:from-blue-500 hover:to-indigo-500 transition-all duration-300"
        >
          Create Employee
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="h-5 w-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
            />
          </svg>
        </button>
      </form>
    </div>
  );
};

export default EmployeeForm;
