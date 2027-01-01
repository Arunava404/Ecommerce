import Cart from "../models/Cart.js";

//add item to cart
export const addToCart=async(req,res)=>{
    try{
        const {userId,productId,quantity}=req.body;
        let cart=await Cart.findOne({userId});
        if(!cart){
            cart=new Cart({
                userId,
                items:[
                {productId:productId,quantity:quantity||1}
            ]});
        }else{
            const item=cart.items.find(
                i=>i.productId.toString()===productId
            );
        //}
        if(item){
            item.quantity+=1;

        }else{
            cart.items.push({
                productId:productId,
                quantity:quantity||1
            });
        }
    }
        await cart.save();
        res.json({
            message:'Items added to cart',
            cart
        })
    }catch(error){
        res.status(500).json({message:"server error",error});
    }
}
//remove item from cart
export const removeItem=async(req,res)=>{
    try{
     const {userId,productId}=req.body;
     const cart=await Cart.findOne({userId});
     if(!cart){
        return res.status(400).json({message:'cart not found'})
     }
     cart.items=cart.items.filter(
        i=>i.productId.toString()!==productId

     );
     await cart.save();
      const updatedCart = await Cart.findOne({ userId })
      .populate("items.productId");

     return  res.status(200).json({
        message:'Item removed successfully',
        cart: updatedCart
     });
    }
    catch(error){
         res.status(500).json({message:'server Error',error});
    }
}
//update item in cart
export const updateQuantity=async(req,res)=>{
try{
 const {userId,productId,quantity}=req.body;
   // Check required fields
    if (!userId || !productId || quantity === undefined) {
      return res.status(400).json({
        message: "userId, productId and quantity are required"
      });
    }
   const cart=await Cart.findOne({userId});
     if(!cart){
        return res.status(400).json({message:'cart not found'})
     }
      const item=cart.items.find(
                i=>i.productId.toString()===productId.toString()
            );
    if(!item){
        return res.status(400).json({message:'cart not found'})
     }
     item.quantity=Number(quantity);
     await cart.save();
      // IMPORTANT: populate products again
    const updatedCart = await Cart.findOne({ userId })
      .populate("items.productId");

    return res.status(200).json({
      message: "Item quantity updated",
      cart: updatedCart
    });

  
    //  res.json({
    //     message:'Item quantity updated',
    //     cart
    //  });

}catch(error){
 res.status(500).json({message:'server Error',error});
}
}
//get cart by user ID
export const getCart=async(req,res)=>{
    try{
        const {userId}=req.params;
        const cart=await Cart.findOne({userId}).populate('items.productId');
        res.json(cart);
    }catch(error){
      res.status(500).json({message:'server Error',error});
    }
}