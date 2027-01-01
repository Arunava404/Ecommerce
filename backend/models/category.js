import mongoose from "mongoose";
const category = mongoose.Schema({
    id:{
        type:Number,
        required:true,
        unique:true
    },
    name:{
        type:String,
        required:true,
        unique:true
    },
    image:{
        type:String,
        required:true
    },
    slug:{
        type:String,
        required:true,
    },
},)
const Category=mongoose.model('Category',category);
export default Category;