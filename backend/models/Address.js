import mongoose from 'mongoose';

const addressSchema=new mongoose.Schema({
   userId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:'User',
    required:true
    },
   
    phone:String,
    fullName:String,
    streetAddress:String,
    city:String,
    state:String,
    pinCode:String,
},{
    timestamps:true

});
export default mongoose.model('Address',addressSchema);