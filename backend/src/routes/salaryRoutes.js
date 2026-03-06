import express from "express";
import {
  createSalary,
  deleteSalary,
  getAllSalary,
  getSalaryById,
  updateSalary,
} from "../controllers/salaryController.js";

const router = express.Router();

router.get("/", getAllSalary);
router.get("/:id", getSalaryById);
router.post("/", createSalary);
router.put("/:id", updateSalary);
router.delete("/:id", deleteSalary);

export default router;
