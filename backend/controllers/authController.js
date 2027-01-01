import User from "../models/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const signupUser = async (req, res)=>{
    try {
        const{name,email,password}=req.body;
        const userExists=await User.findOne({email});
        if(userExists){
            return res.status(400).json({message:"user already exists"});
        }
        //hash password
        const hashPassword=await bcrypt.hash(password,10);
    
        //create user
        await User.create({
            name,
            email,
            password:hashPassword
        });
     res.json({message:"user registered successfully"})

}catch(error){
    
        res.status(500).json({message:"server error",error});
}
};
//login user
export const loginUser=async(req,res)=>{
try{
const{email,password}=req.body
const user=await User.findOne({email});
if(!user){
    return res.status(400).json({message:"user not found"});
}
const isPasswordCorrect=await bcrypt.compare(password,user.password);
if(!isPasswordCorrect){
    return res.status(400).json({message:"invalid credentials"});
}
//generate jwt token

const token=jwt.sign({id:user._id,role:user.role},process.env.JWT_SECRET,{expiresIn:"7d"});
// res.json({message:"user logged in successfully",token});
res.json({message:"user logged in successfully",
    token,
    user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role:user.role
    }
});



}catch(error){
res.status(500).json({message:"server error",error});
}
};
//update user
export const updateUser=async(req,res)=>{
    try{
        const {name,email,password}=req.body;
        const updateData={}
        if(name!==undefined){
           updateData.name=name; 
    }
    if(email!==undefined){
        updateData.email=email;
    }
    if(password!==undefined){
        const hashPassword=await bcrypt.hash(password,10);
        updateData.password=hashPassword;
    }
     const updateUser = await User.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true }
        );
        if(!updateUser){
            return res.status(404).json({message:"user not found"});
        }
        res.json({message:"user updated successfully", user: updateUser});
    } catch (error) {
        console.error(error);
        res.status(500).json({message:"server error", error});
    }
};
//delete User
export const deleteUser=async(req,res)=>{
    const deletedUser=await User.findByIdAndDelete(req.params.id);
if(!deletedUser){
    return res.status(400).json({message:"user not found"});
}
res.json({message:"user deleted succesfully",delteduser:deletedUser})
}