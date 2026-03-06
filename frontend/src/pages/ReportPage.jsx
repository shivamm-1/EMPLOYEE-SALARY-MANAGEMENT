import React, { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar.jsx";
import { formatIndianNumber } from "../lib/utils";
import api from "../lib/axios.js";
import toast from "react-hot-toast";
import { Link } from "react-router";
import { ArrowLeftIcon } from "lucide-react";

const fmtMonthLabel = (ym) => {
  try {
    const d = new Date(ym + "-01");
    return d.toLocaleString(undefined, { month: "long", year: "numeric" });
  } catch (e) {
    return ym;
  }
};

const computeNet = (s) => {
  const n = Number(s.net_salary || 0);
  if (n) return n;
  return (
    Number(s.basic_salary || 0) +
    Number(s.allowances || 0) -
    Number(s.deductions || 0)
  );
};

const ReportPage = () => {
  const [salaries, setSalaries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState("");

  useEffect(() => {
    const fetchSalary = async () => {
      try {
        const res = await api.get("/salary");
        setSalaries(res.data || []);
        const months = (res.data || [])
          .map((s) =>
            s.month ? new Date(s.month).toISOString().slice(0, 7) : null,
          )
          .filter(Boolean);
        const unique = Array.from(new Set(months)).sort((a, b) =>
          b.localeCompare(a),
        );
        setSelectedMonth(
          (prev) => prev || unique[0] || new Date().toISOString().slice(0, 7),
        );
      } catch (error) {
        console.error("Error fetching records", error);
        toast.error("Failed to load records");
      } finally {
        setLoading(false);
      }
    };
    fetchSalary();
  }, []);

  const months = useMemo(() => {
    const m = salaries
      .map((s) =>
        s.month ? new Date(s.month).toISOString().slice(0, 7) : null,
      )
      .filter(Boolean);
    return Array.from(new Set(m)).sort((a, b) => b.localeCompare(a));
  }, [salaries]);

  const filtered = useMemo(() => {
    if (!selectedMonth) return [];
    return salaries.filter((s) => {
      const m = s.month ? new Date(s.month).toISOString().slice(0, 7) : "";
      return m === selectedMonth;
    });
  }, [salaries, selectedMonth]);

  const totals = useMemo(() => {
    const count = filtered.length;
    const total = filtered.reduce((acc, s) => acc + computeNet(s), 0);
    const totalPaid = filtered
      .filter((s) => String(s.status).toUpperCase() === "PAID")
      .reduce((acc, s) => acc + computeNet(s), 0);
    const totalUnpaid = filtered
      .filter((s) => String(s.status).toUpperCase() === "UNPAID")
      .reduce((acc, s) => acc + computeNet(s), 0);
    return { count, total, totalPaid, totalUnpaid };
  }, [filtered]);

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto p-4 mt-6">
        <div className="flex flex-col gap-4 mb-6">
          <div className="flex items-center justify-between gap-4">
            <Link to="/" className="btn btn-outline rounded-lg">
              <ArrowLeftIcon className="h-5 w-5" />
              Back to Home
            </Link>
            <div className="flex items-center gap-3">
              <label className="label">
                <span className="label-text">Select Month</span>
              </label>
              <select
                className="select select-bordered"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
              >
                {months.length === 0 && (
                  <option value={new Date().toISOString().slice(0, 7)}>
                    {fmtMonthLabel(new Date().toISOString().slice(0, 7))}
                  </option>
                )}
                {months.map((m) => (
                  <option key={m} value={m}>
                    {fmtMonthLabel(m)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <h2 className="text-2xl font-semibold">Monthly Salary Report</h2>
        </div>

        {loading && <div className="py-8">Loading Report...</div>}

        {!loading && filtered.length === 0 && (
          <div className="py-8 text-center">No records for selected month.</div>
        )}

        {!loading && filtered.length > 0 && (
          <>
            <div className="mb-6">
              <div className="rounded-lg bg-base-100 shadow-md border border-secondary p-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="flex flex-col">
                    <div className="text-xs font-semibold text-gray-500 uppercase">
                      Total Employees
                    </div>
                    <div className="text-xl font-bold text-primary">
                      {totals.count}
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <div className="text-xs font-semibold text-gray-500 uppercase">
                      Total Salary
                    </div>
                    <div className="text-xl font-bold text-primary">
                      {formatIndianNumber(totals.total)}
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <div className="text-xs font-semibold text-gray-500 uppercase">
                      Total Paid
                    </div>
                    <div className="text-xl font-bold text-success">
                      {formatIndianNumber(totals.totalPaid)}
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <div className="text-xs font-semibold text-gray-500 uppercase">
                      Total Unpaid
                    </div>
                    <div className="text-xl font-bold text-warning">
                      {formatIndianNumber(totals.totalUnpaid)}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="table w-full">
                <thead>
                  <tr>
                    <th>Employee ID</th>
                    <th>Name</th>
                    <th>Month</th>
                    <th className="text-right">Net Salary</th>
                    <th>Status</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((s) => (
                    <tr key={s._id}>
                      <td>{s.employee_id}</td>
                      <td>{s.name}</td>
                      <td>
                        {fmtMonthLabel(
                          new Date(s.month).toISOString().slice(0, 7),
                        )}
                      </td>
                      <td className="text-right">
                        {formatIndianNumber(computeNet(s))}
                      </td>
                      <td>
                        <span
                          className={`badge ${String(s.status).toUpperCase() === "PAID" ? "badge-success" : "badge-warning"}`}
                        >
                          {s.status}
                        </span>
                      </td>
                      <td className="text-right">
                        <Link
                          to={`/salary/${s._id}`}
                          className="btn btn-sm btn-outline"
                        >
                          Edit Record
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ReportPage;
