import React from 'react'
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import "./Apifetch.css";


const Edit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    title: "",
    description: "",
    image: "",
    category: "",
    stock: "",
    price: ""
  });
  const [categories, setCategories] = useState([]);

  // Get categories
  useEffect(() => {

    fetch("http://localhost:5001/api/categories/")
      .then((res) => res.json())
      .then((data) => {
        setCategories(data.categories);
        // setProduct(data.product);
      })
      .catch((err) => console.log(err));

  }, []);


  //Get existing product
  useEffect(() => {

    fetch(`http://localhost:5001/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => {

        console.log("PRODUCT:", data);

        setProduct({
          title: data.product.title,
          description: data.product.description,
          image: data.product.image || "",
          category: data.product.category?._id || "",
          stock: data.product.stock,
          price: data.product.price
        });
      })

      .catch((err) => console.log(err));

  }, [id]);




  // Handle input
  const handleChange = (e) => {

    const { name, value } = e.target;

    setProduct({
      ...product,
      [name]: value
    });

  };


  // Update product
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await fetch(
        `http://localhost:5001/api/products/update/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(product)
        }
      );

      const data = await response.json();

      console.log("UPDATE RESPONSE:", data);

      if (response.ok) {

        alert("Product updated successfully");

        navigate("/");

      } else {

        console.log("Update failed:", data);

      }

    } catch (error) {

      console.log("ERROR:", error);

    }

  };
  //image update 
  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);
    try {
      const response = await fetch("http://localhost:5001/api/upload", {
        method: "POST",
        body: formData
      });
      const data = await response.json();
      console.log(data);
      if (response.ok) {
        setProduct((prev) => ({
          ...prev,
          image: data.image
        }));
        console.log("image URL", data.image);
      }
    } catch (error) {
      console.log(error)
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
            onClick={() => navigate("/")}
          >
            Products
          </button>
          <ThemeToggle />
        </div>
      </nav>
      <div className="add-product-page">
        <div className='box'>
          <h2>Update Product</h2>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="title"
              placeholder="Product title"
              value={product.title}
              onChange={handleChange}
            />

            <textarea
              name="description"
              placeholder="Product description"
              value={product.description}
              onChange={handleChange}
            />

            <select
              name="category"
              value={product.category}
              onChange={handleChange}
            >

              <option value="">
                Select Category
              </option>

              {categories.map((cat) => (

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
            {product.image && (
              <div className="image-preview">
                <img
                  src={product.image}
                  alt="Product"
                  className="edit-product-image"
                />
              </div>
            )}

            <input
              type="number"
              name="stock"
              placeholder="Stock"
              value={product.stock}
              onChange={handleChange}
            />

            <input
              type="number"
              name="price"
              placeholder="Price"
              value={product.price}
              onChange={handleChange}
            />

            <button type="submit">
              Update Product
            </button>

          </form>
        </div>
      </div>
    </div>
  )
}

export default Edit
// 