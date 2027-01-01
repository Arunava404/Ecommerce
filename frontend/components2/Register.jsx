// import React, { useState } from 'react'

// const Register = () => {
//     const[name,setName]=useState();
//     const[email,setEmail]=useState();
//     const[password,setPassword]=useState();
// }
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import { API_URL } from "./api";
import "./Apifetch.css";

const Loggin = () => {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  //Name, Email and password states
  const[name,setName]=useState();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const response = await fetch(
        `${API_URL}/api/auth/signup`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            name,
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      console.log("LOGIN RESPONSE:", data);
      

      if (!response.ok) {
        alert(data.message);
        return;
      }else{
        alert(" Registered succesfull")
          navigate("/Apifetch");
      }

      // Store JWT token
      localStorage.setItem("token", data.token);

      // Store user information
      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

    //   // Check user role
    //   if (data.user.role === "admin") {

    //     navigate("/Apifetch");

    //   } else {
    //    console.log("go to home page")
    //     navigate("/Apifetch");

    //   }

    } catch (error) {

      console.error("LOGIN ERROR:", error);

      alert("Something went wrong");

    }
  };


  return (
    <div className="page-shell">
      <nav className="store-nav">
        <h2
          className="store-nav-brand"
          onClick={() => navigate("/")}
        >
          My Store
        </h2>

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
    <div className="login-page">

      <div className="login-card">

        {/* Left Side */}
        <div className="login-left">

          <h1>Welcome Back!</h1>

          <p>
            Login to continue shopping and explore
            our latest products.
          </p>

          <div className="login-icon">
            🛍️
          </div>

        </div>


        {/* Right Side */}
        <div className="login-right">

          <h2>Login</h2>

          <p className="login-subtitle">
            Enter your details to access your account
          </p>


          <form onSubmit={handleSubmit}>
             {/* Email */}
            <div className="input-group">

              <label>Enter Name</label>

              <input
                type="text"
                placeholder="Enter your email"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

            </div>

            {/* Email */}
            <div className="input-group">

              <label>Email Address</label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

            </div>


            {/* Password */}
            <div className="input-group">

              <label>Password</label>

              <div className="password-box">

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  className="show-password"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? "Hide" : "Show"}
                </button>

              </div>

            </div>


            {/* Remember + Forgot */}
            <div className="login-options">

              <label className="remember">

                <input type="checkbox" />

                Remember me

              </label>


              <a href="#">
                Forgot Password?
              </a>

            </div>


            {/* Login Button */}
            <button
              type="submit"
              className="login-btn"
            >
              Register
            </button>

          </form>


          {/* Signup */}
          {/* <p className="signup-text">

            Don't have an account?

            <a href="/Register">
              {" "}Create Account
            </a>

          </p> */}

        </div>

      </div>

    </div>
    </div>
  );
};

export default Loggin;