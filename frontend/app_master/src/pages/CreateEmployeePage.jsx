import React from "react";
import { Link } from "react-router-dom";
import EmployeeForm from "../components/EmployeeForm";
import { FaBackward } from "react-icons/fa";

const CreateEmployeePage = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 py-10 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 items-center">

          {/* Left Side */}
          <div className="space-y-6">
            <div className="overflow-hidden rounded-3xl shadow-2xl border border-slate-700">
              <img
                src="https://img.freepik.com/free-vector/employee-management-concept-illustration_114360-7895.jpg?w=2000"
                alt="Employee Management"
                className="w-full h-full object-cover hover:scale-105 transition duration-500"
              />
            </div>

            <div className="bg-slate-900/60 backdrop-blur-md border border-slate-700 rounded-2xl p-6">
              <h3 className="text-3xl font-bold text-white leading-relaxed">
                Empower your business with our employee management system
              </h3>

              <p className="mt-4 text-slate-300 text-lg">
                Create, organize and manage employee records efficiently
                through a modern dashboard experience.
              </p>
            </div>
          </div>

          {/* Right Side */}
          <div className="bg-slate-900/70 backdrop-blur-lg border border-slate-700 rounded-3xl shadow-2xl p-8">
            <div className="mb-8">
              <h2 className="text-4xl font-bold text-white mb-4">
                Create Employee
              </h2>

              <Link
                to="/"
                className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium transition duration-300"
              >
                <FaBackward />
                Back to all Employee List
              </Link>
            </div>

            <EmployeeForm />
          </div>

        </div>
      </div>
    </section>
  );
};

export default CreateEmployeePage;