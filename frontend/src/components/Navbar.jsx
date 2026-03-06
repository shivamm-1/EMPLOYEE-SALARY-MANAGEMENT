import React from "react";
import { Link } from "react-router";
import { PlusIcon, ChartBarIcon, Home, FileBarChart } from "lucide-react";
const Navbar = () => {
  return (
    <header className="bg-violet-950 border-b border-base-content/10">
      <div className="ms-auto max-6xl p-4">
        <div className="flex item-center justify-between ">
          <h1 className="text-3xl font-bold text-primary font-mono tracking-tight">
            Employee Salary Management
          </h1>

          <div className="flex items-center gap-4">
            <Link
              to="/report"
              className="btn btn-outline rounded-xl"
              title="Report"
            >
              <ChartBarIcon className="size-5" />
              <span>Report </span>
            </Link>

            <Link to="/create" className="btn btn-primary rounded-xl">
              <PlusIcon className="size-5" /> <span>New Record </span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
