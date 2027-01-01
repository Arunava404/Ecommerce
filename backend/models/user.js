import mongoose from "mongoose";

const userSchema = mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
      role: {
      type: String,
      required: true,
      default: "User"
  },
    password:{
        type:String,
        required:true
    },
},
    {
        timestamps:true
    
});

export default mongoose.model('User', userSchema);