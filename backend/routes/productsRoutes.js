import express from "express";
import { getProducts, createProduct, updateProduct, deleteProduct,filterProducts,getProductById } from "../controllers/productController.js";

const router=express.Router();
//route to create a new product
router.post('/add',createProduct);

//route to get all product
router.get('/',getProducts);

//route to get filter products
router.get('/filter',filterProducts);

//route to update a product by ID
router.put('/update/:id',updateProduct);

//route  to delete product
router.delete('/delete/:id',deleteProduct); 
router.get("/:id", getProductById);

export default router;