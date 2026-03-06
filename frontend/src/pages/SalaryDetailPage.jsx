import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import api from "../lib/axios.js";
import toast from "react-hot-toast";
import { LoaderIcon, Trash2Icon, ArrowLeftIcon } from "lucide-react";

const SalaryDetailPage = () => {
  const [salary, setSalary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchSalary = async () => {
      try {
        const res = await api.get(`/salary/${id}`);
        setSalary(res.data);
      } catch (error) {
        console.error(":Error fetching salary", error);
        toast.error("Failed to fetch the record");
      } finally {
        setLoading(false);
      }
    };
    fetchSalary();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this record?")) return;
    try {
      await api.delete(`/salary/${id}`);
      toast.success("Record deleted successfully");
      navigate("/");
    } catch (error) {
      console.error("Error deleting record", error);
      toast.error("Failed to delete record");
    }
  };

  const handleSave = async () => {
    if (
      !salary.name.trim() ||
      !salary.employee_id ||
      !salary.designation.trim() ||
      !salary.basic_salary == null ||
      !salary.allowances == null ||
      !salary.deductions == null ||
      !salary.month ||
      !salary.status.trim()
    ) {
      toast.error("Please provide all details");
      return;
    }
    setSaving(true);
    try {
      await api.put(`/salary/${id}`, {
        employee_id: Number(salary.employee_id),
        name: salary.name,
        designation: salary.designation,
        basic_salary: Number(salary.basic_salary),
        allowances: Number(salary.allowances),
        deductions: Number(salary.deductions),
        net_salary: Number(salary.net_salary),
        month: salary.month,
        status: salary.status,
      });
      toast.success("Record updated successfully");
      navigate("/");
    } catch (error) {
      console.error("Error updating record", error);
      toast.error("Failed to update record");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <LoaderIcon className="animatie-spin size-10" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-21 mx-auto">
          {/*Header*/}
          <div className="flex items-center justify-between mb-6">
            <Link to="/" className="btn btn-outline rounded-lg">
              <ArrowLeftIcon className="h-5 w-5" /> Back to Records
            </Link>

            <button
              onClick={handleDelete}
              className="btn btn-error btn-outline rounded-lg"
            >
              <Trash2Icon className="h-5 w-5" />
              Delete Record
            </button>
          </div>

          {/*FORM CARD*/}
          <div className="card bg-base-100 shadow-lg">
            <div className="card-body">
              {/* EMPLOYEE ID */}
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Employee ID</span>
                </label>
                <input
                  type="number"
                  placeholder="Employee ID"
                  className="input input-bordered"
                  value={salary.employee_id}
                  onChange={(e) =>
                    setSalary({ ...salary, employee_id: e.target.value })
                  }
                />
              </div>

              {/* NAME */}
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Name</span>
                </label>
                <input
                  type="text"
                  placeholder="Name"
                  className="input input-bordered"
                  value={salary.name}
                  onChange={(e) =>
                    setSalary({ ...salary, name: e.target.value })
                  }
                />
              </div>

              {/* DESIGNATION */}
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Designation</span>
                </label>
                <input
                  type="text"
                  placeholder="Designation"
                  className="input input-bordered"
                  value={salary.designation}
                  onChange={(e) =>
                    setSalary({ ...salary, designation: e.target.value })
                  }
                />
              </div>

              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Basic Salary</span>
                </label>
                <input
                  type="number"
                  placeholder="Basic Salary"
                  className="input input-bordered"
                  value={salary.basic_salary}
                  onChange={(e) =>
                    setSalary({ ...salary, basic_salary: e.target.value })
                  }
                />
              </div>

              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text"> Allowances </span>
                </label>
                <input
                  text="number"
                  placeholder="Allowances"
                  className="input input-borderd"
                  value={salary.allowances}
                  onChange={(e) =>
                    setSalary({ ...salary, allowances: e.target.value })
                  }
                />
              </div>

              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text"> Deductions </span>
                </label>
                <input
                  text="number"
                  placeholder="Deductions"
                  className="input input-borderd"
                  value={salary.deductions}
                  onChange={(e) =>
                    setSalary({ ...salary, deductions: e.target.value })
                  }
                />
              </div>

              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Net Salary</span>
                </label>
                <input
                  type="number"
                  className="input input-bordered bg-base-200"
                  value={
                    Number(salary.basic_salary || 0) +
                    Number(salary.allowances || 0) -
                    Number(salary.deductions || 0)
                  }
                  onChange={(e) =>
                    setSalary({ ...salary, net_salary: e.target.value })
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
                  value={
                    salary.month
                      ? new Date(salary.month).toISOString().split("T")[0]
                      : ""
                  }
                  onChange={(e) =>
                    setSalary({ ...salary, month: e.target.value })
                  }
                />
              </div>

              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text"> Status </span>
                </label>
                <select
                  className="select select-bordered"
                  value={salary.status}
                  onChange={(e) =>
                    setSalary({ ...salary, status: e.target.value })
                  }
                  required
                >
                  <option value="">Select Status</option>
                  <option value="PAID">PAID</option>
                  <option value="UNPAID">UNPAID</option>
                </select>
              </div>

              {/*ACTION*/}
              <div className="card-actions justify-end">
                <button
                  className="btn btn-primary"
                  disabled={saving}
                  onClick={handleSave}
                >
                  {saving ? "Saving ..." : "Save Changes"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default SalaryDetailPage;
