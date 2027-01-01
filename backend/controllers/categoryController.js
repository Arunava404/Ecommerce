import Category from "../models/category.js";
import slugify from "slugify";

// Create category
export const createCategory = async (req, res) => {
    try {
        const { id, name, image } = req.body;

        if (!id || !name || !image) {
            return res.status(400).json({
                message: "id, name and image are required"
            });
        }

        const slug = slugify(name, {
            lower: true,
            strict: true
        });

        const result = await Category.create({
            id,
            name,
            image,
            slug
        });

        res.status(201).json({
            message: "category created successfully",
            result
        });

    } catch (error) {
        res.status(500).json({
            message: "server error",
            error: error.message
        });
    }
};


// Delete category
export const deleteCategory = async (req, res) => {
    try {
        const deletedCategory = await Category.findByIdAndDelete(
            req.params.id
        );

        if (!deletedCategory) {
            return res.status(404).json({
                message: "category not found"
            });
        }

        res.json({
            message: "category deleted successfully",
            deletedCategory
        });

    } catch (error) {
        res.status(500).json({
            message: "server error",
            error: error.message
        });
    }
};


// Update category
export const updateCategory = async (req, res) => {
    try {
        const { id,name, image } = req.body;

        const updateData = {};
        if (id !== undefined) {
            updateData.id = id;
        }
        if (name !== undefined) {
            updateData.name = name;

            updateData.slug = slugify(name, {
                lower: true,
                strict: true
            });
        }

        if (image !== undefined) {
            updateData.image = image;
        }

        const updatedCategory = await Category.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true }
        );

        if (!updatedCategory) {
            return res.status(404).json({
                message: "category not found"
            });
        }

        res.json({
            message: "category updated successfully",
            updatedCategory
        });

    } catch (error) {
        res.status(500).json({
            message: "server error",
            error: error.message
        });
    }
};


// Get all categories
export const getCategories = async (req, res) => {
    try {
        const categories = await Category
            .find()
            .sort({ createdAt: -1 });

        res.json({
            message: "categories fetched successfully",
            categories
        });

    } catch (error) {
        res.status(500).json({
            message: "server error",
            error: error.message
        });
    }
};
