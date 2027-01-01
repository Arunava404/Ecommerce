import Product from "../models/product.js";
import Category from "../models/category.js";
import mongoose from "mongoose";

//create a new product
export const createProduct=async(req,res)=>{
    try{
        const products=Array.isArray(req.body)?req.body:[req.body];
        //const {categoryId}=req.body;
        // Check category exists===============
        //const categoryExists = await Category.findById(req.body.category);
         const invalidProducts=[];
    for(const product of products){
       
        if(!product.category)
        return res.status(400).json({
            message:`catagory not found for product:${product.title}`     
           });
           const categoryExists=await Category.findById(product.category);
            
           if(!categoryExists){
                invalidProducts.push({
                    product:product.title,
               // message:"category does not match ",
               });
           }
    }
     if (invalidProducts.length > 0) {
            return res.status(400).json({
                message: "Category validation failed",
                products: invalidProducts
            });
        }


    // if (!categoryExists) {
    //   return res.status(404).json({
    //     message: "Category not found",
    //   });
    // }
        const product=await Product.insertMany(req.body);
        res.json({
            message:'product created successfully',
            //for getting just name
           // product:{name:product.name},
           product:product
        })
    }catch(error){
        console.error(error);
        res.status(500).json({
            message:"server error",
            error: error.message});
    }
};
//get all products
export const getProducts=async(req,res)=>{
    try{
       // const{search,category}=req.query;
        // let filter={};
        // if(search){
        //     filter.title={$regex:search,$options:'i'}
        // }
        // if(category){
        //     filter.category=category;
        // }
        //get page & limit
        const search= req.query.search||"";
        const filter={};
        const page=parseInt(req.query.page)||1;
        const limit=parseInt(req.query.limit)||40;
        const category = req.query.category || "";

         if(search)
            {filter.title = {$regex: search, $options: "i"};
        }
        if(category){
            filter.category=category;
        }

        //calculate how many documents to skip
        const skip=(page-1)*limit;

        //get total number of products
        const totalProducts=await Product.countDocuments(filter);
       //total pages
        const totalPages = Math.ceil(totalProducts / limit);
        //get products for current page
        const products=await Product.find(filter).populate("category")
       // .sort({createdAt:-1})
        .skip(skip)
        .limit(limit);
        res.json({
            message:"products fetched successfully",
             totalProducts ,
            products,
            totalPages,
            CurrentPage:page
           
        })
    }catch(error){
        res.status(500).json({message:"server error",error});
    }
};
//update a product
export const updateProduct=async(req,res)=>{
    try{
        const product=await Product.findByIdAndUpdate(
            req.params.id,
            {$set:req.body},{new:true,runValidators:true}
        );
        res.json({
            message:"product updated successfully",
            product,
        });
    }
    catch(error){
        res.status(500).json({message:"server error",error});
    }
}
//delete a product
export const deleteProduct=async(req,res)=>{
    try{
        await Product.findByIdAndDelete(req.params.id);
        res.json({
            message:"product deleted successfully",
        });
    }catch(error){
        res.status(500).json({message:"server error",error});
    }
};
//
// export const getproducts= async(req,res)=>{
//      try{
//         const product=await Product.find().populate("category").sort({createdAt:-1});
//         res.status(200).json({
//             product
//         })
//     }
    
//     catch(err){
//         console.log(err);
//         res.status(500).json({
//             message: "server error",err
//         });
//     }
// }
//pagination 

//get products based on filter
export const filterProducts=async(req,res)=>{
    try{
    const filter=[];
     const {category,title,minPrice,maxPrice}=req.query;
    //const {title}=req.query;

      if (category && mongoose.Types.ObjectId.isValid(category)) {
            filter.push({
                category: category
            });
        }
    if(title){
        filter.push({
            title:{$regex:title,$options:'i'}
        });
    }
    if(minPrice||maxPrice){
       const priceFilter={};
        if(minPrice){
            priceFilter.$gte=Number(minPrice);
        }
        if(maxPrice){
            priceFilter.$lte=Number(maxPrice);
        }
        filter.push({
            price:priceFilter
          });            
    }
   // final query
    let query={};
    if(filter.length>0){
        query.$and=filter;
    }
    const products=await Product.find(query).populate("category");
    res.json({
        message:"products fetched successfully",
        products
    });
}catch(error){
    console.log(error);
    res.status(500).json({
        message:"server error",
        error:error.message
    });
}
};
//new================
// get single product by id
export const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id)
            .populate("category");

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product fetched successfully",
            product
        });

    } catch (error) {
        console.log("GET PRODUCT ERROR:", error);

        res.status(500).json({
            message: "server error",
            error: error.message
        });
    }
};