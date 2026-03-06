import api from "../lib/axios.js";
import { ArrowLeftIcon } from "lucide-react";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router";

const CreatePage = () => {
  const [employee_id, setEmployee_id] = useState("");
  const [name, setName] = useState("");
  const [designation, setDesignation] = useState("");
  const [basic_salary, setBasic_salary] = useState("");
  const [allowances, setAllowances] = useState("");
  const [deductions, setDeductions] = useState("");
  // net salary will be derived from the other values

  const [month, setMonth] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // compute net salary before sending
    const net_salary =
      Number(basic_salary || 0) +
      Number(allowances || 0) -
      Number(deductions || 0);
    try {
      await api.post("/salary", {
        employee_id: Number(employee_id),
        name,
        designation,
        basic_salary: Number(basic_salary),
        allowances: Number(allowances),
        deductions: Number(deductions),
        net_salary,
        month,
        status,
      });
      toast.success("Record created successfully!");
      navigate("/");
    } catch (error) {
      console.log("Error creating record", error);
      toast.error("Failed to create record.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Link to={"/"} className="btn btn-outline mb-6">
            <ArrowLeftIcon className="size-5" /> Back to Salary{" "}
          </Link>
          <div className="card bg-base-100">
            <div className="card-body">
              <h2 className="card-title text-2xl mb-4"> Create New Salary </h2>
              <form onSubmit={handleSubmit}>
                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text"> Employee ID </span>
                  </label>
                  <input
                    type="number"
                    placeholder="Employee ID"
                    className="input input-borderd"
                    value={employee_id}
                    onChange={(e) => setEmployee_id(e.target.value)}
                    required
                  />
                </div>

                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text"> Name </span>
                  </label>
                  <input
                    type="text"
                    placeholder="Employee Name"
                    className="input input-borderd"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text"> Designation </span>
                  </label>
                  <input
                    type="text"
                    placeholder="Designation"
                    className="input input-borderd"
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    required
                  />
                </div>
                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text"> Basic Salary </span>
                  </label>
                  <input
                    type="number"
                    placeholder="Basic Salary"
                    className="input input-borderd"
                    value={basic_salary}
                    onChange={(e) => setBasic_salary(e.target.value)}
                    required
                  />
                </div>

                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text"> Allowances </span>
                  </label>
                  <input
                    type="number"
                    placeholder="Allowances"
                    className="input input-borderd"
                    value={allowances}
                    onChange={(e) => setAllowances(e.target.value)}
                    required
                  />
                </div>

                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text"> Deductions </span>
                  </label>
                  <input
                    type="number"
                    placeholder="Deductions"
                    className="input input-borderd"
                    value={deductions}
                    onChange={(e) => setDeductions(e.target.value)}
                    required
                  />
                </div>

                {/* show computed net salary read-only for user feedback */}
                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text">Net Salary</span>
                  </label>
                  <input
                    type="number"
                    className="input input-bordered bg-base-200"
                    value={
                      Number(basic_salary || 0) +
                      Number(allowances || 0) -
                      Number(deductions || 0)
                    }
                    readOnly
                  />
                </div>

                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text"> Month </span>
                  </label>
                  <input
                    type="date"
                    placeholder="Month"
                    className="input input-borderd"
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    required
                  />
                </div>

                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text"> Status </span>
                  </label>
                  <select
                    className="select select-bordered"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    required
                  >
                    <option value="">Select status</option>
                    <option value="PAID">PAID</option>
                    <option value="UNPAID">UNPAID</option>
                  </select>
                </div>

                <div className="card-action justify-end">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? "Creating ..." : "Create Salary"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePage;
