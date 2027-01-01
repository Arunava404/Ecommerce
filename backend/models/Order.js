import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    items:[
        {
            productId:{
                type:mongoose.Schema.Types.ObjectId,
                ref:'Product',
                required:true
            },
            quantity:Number,
            
            price:Number
        }
    ],
    
   address:{
    fullName:String,
    phone:String,
    addressLine:String,
    city:String,
    state:String,
    pinCode:String
   },
   totalAmount:Number,
   paymentMethod:{
    type:String,
    default:'COD'
   },
   status:{
    type:String,
    default:'placed',
   },
   },{
timestamps:true
   }
   
    );
    export default mongoose.model('Order',OrderSchema);