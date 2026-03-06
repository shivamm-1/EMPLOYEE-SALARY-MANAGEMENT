import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar.jsx";
import api from "../lib/axios.js";
import toast from "react-hot-toast";
import SalaryCard from "../components/SalaryCard.jsx";
import SalaryNotFound from "../components/SalaryNotFound.jsx";
import { formatData2 } from "../lib/utils.js";

const HomePage = () => {
  const [salary, setSalary] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [designationFilter, setDesignationFilter] = useState("");

  useEffect(() => {
    const fetchSalary = async () => {
      try {
        const res = await api.get("/salary");
        console.log(res.data);
        setSalary(res.data);
      } catch (error) {
        console.log("Error fetching records");
        console.log(error);
        toast.error("Failed to load records");
      } finally {
        setLoading(false);
      }
    };
    fetchSalary();
  }, []);

  const statusOptions = Array.from(
    new Set(salary.map((item) => item.status).filter(Boolean)),
  ).sort();
  const designationOptions = Array.from(
    new Set(salary.map((item) => item.designation).filter(Boolean)),
  ).sort();

  const filteredSalary = salary.filter((item) => {
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      item.name.toLowerCase().includes(query) ||
      item.designation.toLowerCase().includes(query) ||
      item.status.toLowerCase().includes(query) ||
      formatData2(new Date(item.month)).toLowerCase().includes(query) ||
      item.employee_id.toString().toLowerCase().includes(query) ||
      item.net_salary.toString().includes(query);

    const matchesStatus = !statusFilter || item.status === statusFilter;
    const matchesDesignation =
      !designationFilter || item.designation === designationFilter;

    return matchesSearch && matchesStatus && matchesDesignation;
  });

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto p-4 mt-6">
        <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Search here..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input input-bordered w-full"
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="select select-bordered w-full"
          >
            <option value="">All Status</option>
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          <select
            value={designationFilter}
            onChange={(e) => setDesignationFilter(e.target.value)}
            className="select select-bordered w-full"
          >
            <option value="">All Designations</option>
            {designationOptions.map((designation) => (
              <option key={designation} value={designation}>
                {designation}
              </option>
            ))}
          </select>
        </div>

        {loading && (
          <div className="text-center text-primary py-10">
            Loading records ...
          </div>
        )}

        {salary.length === 0 && !loading && <SalaryNotFound />}

        {salary.length > 0 && filteredSalary.length === 0 && !loading && (
          <div className="text-center text-primary py-10">
            No matching records found.
          </div>
        )}

        {salary.length > 0 && filteredSalary.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSalary.map((salary) => (
              <SalaryCard
                key={salary._id}
                salary={salary}
                setSalary={setSalary}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
