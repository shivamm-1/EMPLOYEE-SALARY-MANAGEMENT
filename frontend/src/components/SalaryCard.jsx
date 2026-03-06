import React from "react";
import { Link, useLocation } from "react-router";
import {
  UserCircle,
  IndianRupee,
  IdCard,
  CircleCheck,
  XCircle,
  Edit2,
  Trash2,
} from "lucide-react";
import { formatData, formatData2, formatIndianNumber } from "../lib/utils";
import api from "../lib/axios";
import toast from "react-hot-toast";
import { useState } from "react";

const SalaryCard = ({ salary, setSalary }) => {
  const [showModal, setShowModal] = useState(false);
  const location = useLocation();
  const isActive = location.pathname === `/salary/${salary._id}`;
  const computeNetSalary = () => {
    return (
      Number(salary.basic_salary || 0) +
      Number(salary.allowances || 0) -
      Number(salary.deductions || 0)
    );
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/salary/${salary._id}`);
      setSalary((prev) => prev.filter((s) => s._id !== salary._id));
      toast.success("Salary deleted successfully");
    } catch {
      toast.error("Failed to delete salary");
    } finally {
      setShowModal(false);
    }
  };

  return (
    <>
      {/* CARD */}

      <Link
        to={`/salary/${salary._id}`}
        className={`relative block rounded-xl bg-base-100 p-4 border transition-all duration-200 ${
          isActive ? "border-primary shadow-lg" : "border-base-300"
        } hover:border-primary hover:shadow-xl`}
      >
        <div className="hover-3d">
          {/* Top Row */}
          <div className="flex justify-between items-start">
            <p className="badge badge-primary rounded-lg">
              {salary.employee_id}
            </p>
            <span className="badge badge-secondary rounded-lg">
              {formatData2(new Date(salary.month))}
            </span>
          </div>

          {/* Employee Info */}
          <div className="mt-4 space-y-2">
            {/* Name */}
            <div className="flex items-center gap-2 text-base-content/70">
              <UserCircle className="size-4 text-primary" />
              <p className="text-sm line-clamp-1">{salary.name}</p>
            </div>

            {/* Designation */}
            <div className="flex items-center gap-2 text-base-content/70">
              <IdCard className="size-4 text-primary" />
              <p className="text-sm line-clamp-1">{salary.designation}</p>
            </div>

            {/* Rupee */}
            <div className="flex items-center gap-2 text-base-content/70">
              <IndianRupee className="size-4 text-primary" />
              <p className="text-sm line-clamp-1">
                {formatIndianNumber(computeNetSalary())}
              </p>
            </div>

            {/* Status */}
            <div className="flex items-center gap-2 text-base-content/70">
              {salary.status === "PAID" ? (
                <CircleCheck className="size-4 text-green-500" />
              ) : (
                <XCircle className="size-4 text-red-500" />
              )}
              <p className="text-sm line-clamp-1">{salary.status}</p>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-6 flex justify-between items-center">
            <span className="text-xs text-base-content/60">
              {formatData(new Date(salary.createdAt))}
            </span>

            {/* Action Icons */}
            <div className="flex items-center gap-4">
              {/* EDIT */}
              <div className="tooltip tooltip-warning" data-tip="Edit Record">
                <Edit2 className="size-4 text-warning hover:scale-110 transition" />
              </div>

              {/* DELETE */}
              <div className="tooltip tooltip-error" data-tip="Delete Record">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    setShowModal(true);
                  }}
                  className="text-error hover:scale-110 transition"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            </div>
          </div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
        </div>
      </Link>

      {/* DELETE CONFIRMATION MODAL */}
      {showModal && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg text-error flex items-center gap-2">
              <Trash2 className="size-5" /> Delete Salary
            </h3>
            <p className="py-4 text-base-content/70">
              Are you sure you want to delete
              <span className="font-semibold text-base-content">
                {" "}
                "{salary.name}'s {formatData2(new Date(salary.month))} Record?"
              </span>
              <br /> This action cannot be undone.
            </p>
            <div className="modal-action">
              <button
                className="btn btn-ghost rounded-lg"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
              <button
                className="btn btn-error flex items-center gap-2 rounded-lg"
                onClick={handleDelete}
              >
                <Trash2 className="size-4" /> Delete
              </button>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
};

export default SalaryCard;
