import express from "express";

import {
    createCategory,
    deleteCategory,
    updateCategory,
    getCategories,
} from "../controllers/categoryController.js";

const router = express.Router();

// Create category
router.post("/", createCategory);

// Get all categories
router.get("/", getCategories);


// Update category
router.put("/:id", updateCategory);

// Delete category
router.delete("/:id", deleteCategory);

export default router;