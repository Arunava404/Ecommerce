import express from 'express';
import { addToCart,  removeItem, updateQuantity, getCart } from '../controllers/cartController.js';

const router=express.Router();

//add item to cart
router.post('/add',addToCart);
//remove item from cart
router.delete('/remove',removeItem);
//update item quantity in cart
router.put('/update',updateQuantity);
//get cart by user ID
router.get('/:userId',getCart);

export default router;