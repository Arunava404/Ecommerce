import { useState } from "react";

function App() {
  const [showPassword, setShowPassword] = useState(false);

  const handleClick = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div>
      <input
        type={showPassword ? "text" : "password"}
        placeholder="Enter password"
      />

      <button onClick={handleClick}>
        {showPassword ? "Hide Password" : "Show Password"}
      </button>
    </div>
  );
}

export default App;