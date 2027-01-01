import React from 'react'
import { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import { API_URL } from "./api";
import "./Apifetch.css";

const Add = () => {
  const navigate = useNavigate();

const [products,setProducts]=useState({
  title:"",
  description:"",
  image:"",
  category:"",
  stock:"",
  price:""
});
const [categories,setcategories]=useState([]);
//get categories from backend
useEffect(()=>{
  fetch(`${API_URL}/api/categories/`)
  .then((res)=>res.json())
  .then((data)=>{
    console.log(data);
    setcategories(data.categories);
  })
  .catch((err)=>console.log(err));

},[]);
//handle input
const handleChange=(e)=>{
  const {name,value} = e.target;
  setProducts({
    ...products,
    [name]:value
  });
};
//handle image input
const handleImageChange=async (e)=>{
  const file=e.target.files[0];
  if(!file) return;

  const formData=new FormData();
  formData.append("image",file);
  try{
    const response=await fetch(`${API_URL}/api/upload`,{
      method:"POST",
      body:formData
      });
      const data=await response.json();
      console.log(data);
if(response.ok){
      setProducts((prev)=>({
        ...prev,
        image:data.image
      }));
      console.log("image URL",data.image);
    }
  } catch(error){
    console.log(error)
  }
};
//submit product
// const handleSubmit=async (e)=>{
//   e.preventDefault();
//    console.log("SUBMIT BUTTON CLICKED");
//   try{
//     const response=await fetch("http://localhost:5001/api/products/add",{
//     method:"POST",
//     headers:{
//       "Content-Type":"application/json"
//     },
//     body:JSON.stringify(products)
//   })
//   .then((res)=>res.json())
//   .then((data)=>{
//     console.log(data);
    
//   })

//   .catch((err)=>console.log(err));
//    const data = await response.json();

//       console.log(data);

//       if (response.ok) {
//         alert("Product added successfully");
//          navigate("/");
//         setProducts({
//           title: "",
//           description: "",
//           category: "",
//           image: "",
//           stock: 0,
//           price: ""
//         });
//       }

//     } catch (error) {

//       console.log(error);

//     }

//   };
const handleSubmit = async (e) => {
  e.preventDefault();

  console.log("PRODUCT DATA:", products);

  try {
    const response = await fetch(
      `${API_URL}/api/products/add`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(products)
      }
    );

    const data = await response.json();

    console.log("BACKEND RESPONSE:", data);

    if (response.ok) {
       alert("Product added successfully");

      setProducts({
        title: "",
        description: "",
        category: "",
        image: "",
        stock: "",
        price: ""
      });

      navigate("/");
    } else {
      console.log("Product creation failed:", data);
    }

  } catch (error) {
    console.log("ERROR:", error);
  }
};

 return (

    <div className="page-shell">
     
     {/* style={{alignItems:"center",alignContent:"center",display:"inline-block"}}> */}
        <nav className="store-nav">

        {/* Logo / Website Name */}
        <h2
          className="store-nav-brand"
          onClick={() => navigate("/")}
        >
          My Store
        </h2>

        {/* Navbar Links */}
        <div className="store-nav-static-links">

          <button
            type="button"
            className="store-nav-link"
            onClick={() => navigate("/Apifetch")}
          >
            Products
          </button>
          <ThemeToggle />
          </div>
          </nav>
          <div className="add-product-page">
<div className='box'>
      <h2>Add Product</h2>

      <form onSubmit={handleSubmit}>

        {/* Title */}
        <input
          type="text"
          name="title"
          placeholder="Product title"
          value={products.title}
          onChange={handleChange}
        />

        {/* Description */}
        <textarea
          name="description"
          placeholder="Product description"
          value={products.description}
          onChange={handleChange}
        />

        {/* Category */}
        <select
          name="category"
          value={products.category}
          onChange={handleChange}
        >

          <option value="">
            Select Category
          </option>

          {categories?.map((cat) => (

            <option
              key={cat._id}
              value={cat._id}
            >
              {cat.name}
            </option>

          ))}

        </select>

        {/* Image */}
        <input
          type="file"
          name="image"
          placeholder="Image URL"
          // value={products.image}
          accept="image/*"
          onChange={handleImageChange}
        />

        {/* Stock */}
        <input
          type="number"
          name="stock"
          placeholder="Stock"
          value={products.stock}
          onChange={handleChange}
        />

        {/* Price */}
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={products.price}
          onChange={handleChange}
        />

        <button type="submit" >
          Add Product
        </button>

      </form>
</div>
</div>
    </div>

  );
}

export default Add