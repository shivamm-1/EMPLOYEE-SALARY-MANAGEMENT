import Salary from "../models/salaryModel.js";

export async function getAllSalary(_, res) {
  try {
    const salaries = await Salary.find().sort({ createdAt: -1 });
    res.status(200).json(salaries);
  } catch (error) {
    console.error("Error in getAllSalary controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function getSalaryById(req, res) {
  try {
    const salary = await Salary.findById(req.params.id);
    if (!salary) return res.status(404).json({ message: "Salary not found" });
    res.status(200).json(salary);
  } catch (error) {
    console.error("Error in getSalaryById controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function createSalary(req, res) {
  try {
    const { employee_id, name, designation, basic_salary, allowances, deductions, net_salary, month, status } = req.body;
    if (!employee_id || !name || !designation || basic_salary == null || allowances == null || deductions == null || net_salary == null || !month || !status) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const salary = new Salary({ employee_id, name, designation, basic_salary, allowances, deductions, net_salary, month, status });

    const savedSalary = await salary.save();
    res.status(201).json({ savedSalary });
  } catch (error) {
    console.error("Error in createSalary controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function updateSalary(req, res) {
  try {
    const { employee_id, name, designation, basic_salary, allowances, deductions, net_salary, month, status } = req.body;
    const updatedSalary = await Salary.findByIdAndUpdate(
      req.params.id,
      { employee_id, name, designation, basic_salary, allowances, deductions, net_salary, month, status },
      { new: true },
    );
    if (!updatedSalary)
      return res.status(404).json({ message: "Salary not found" });
    res.status(200).json(updatedSalary);
  } catch (error) {
    console.error("Error in updateSalary controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function deleteSalary(req, res) {
  try {
    const deletedSalary = await Salary.findByIdAndDelete(req.params.id);
    if (!deletedSalary)
      return res.status(404).json({ message: "Salary not found" });
    res.status(200).json({ message: "Salary Deleted Successfully" });
  } catch (error) {
    console.error("Error in deleteSalary controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}
