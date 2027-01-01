import Address from "../models/Address.js";

export const saveAddress=async(req,res)=>{
    try{
        const address=await Address.create(req.body);
        res.json({message:"address added successfully",address})
    }
    catch(error){
        res.status(500).json({message:"server error",error});
    }
};
//get addresses by user Id
export const getAddress=async(req,res)=>{
    try{
        const address=await Address.find({userId:req.params.userId});
        res.json({message:"addresses retrieved successfully",address})
    }
    catch(error){
        res.status(500).json({message:"server error",error});
    }
};