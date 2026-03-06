import mongoose from "mongoose";

const salarySchema = new mongoose.Schema(
  {
    employee_id: {
      type: Number,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    designation: {
      type: String,
      required: true,
    },
    basic_salary: {
      type: Number,
      required: true,
    },
    allowances: {
      type: Number,
      required: true,
    },
    deductions: {
      type: Number,
      required: true,
    },
    net_salary: {
      type: Number,
      required: true,
    },
    month: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

const Salary = mongoose.model("Salary", salarySchema);
export default Salary;
