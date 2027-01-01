import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import Product from "../models/product.js";

export const placeOrder=async(req,res)=>{
    try{
       const {userId,address}=req.body;
       //get cart
         const cart=await Cart.findOne({userId}).populate('items.productId');
         if(!cart||cart.items.length===0){
      return res.status(400).json({message:"cart is empty"});
    }
    //prepare order items
    const orderItems=cart.items.map(item=>({
        productId:item.productId._id,
        quantity:item.quantity,
        price:item.productId.price
    }));
    console.log( orderItems);
    //calculate total ammount
    const totalAmount=orderItems.reduce((total,item)=>total+(item.price*item.quantity),0)
    //deduct stock from product
    for(let item of cart.items){
        await Product.findByIdAndUpdate(item.productId._id,{$inc:{stock:-item.quantity}});
    }
    //create new order
    const newOrder=await Order.create({
        userId,
        items:orderItems,
        address,
        totalAmount,
        paymentMethod:"COD",
        status:"placed",

    });
    //Clear Cart
    await Cart.findOneAndUpdate({userId},{items:[]});
    res.status(201).json({message:"Order placed succesfully",orderId:newOrder._id});
    }catch(error){
        res.status(500).json({message:"server error",error});
    }
}