import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const [username, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

 const handleLogin = async (e) => {
  e.preventDefault();

  if (!username || !password) {
    setMessage("Please fill all fields");
    return;
  }

  const res = await fetch("http://localhost:5000/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  });

  const data = await res.json();
  setMessage(data.message);

  if (res.ok) {
    if (data.message === "Admin login successful") {
      navigate("/admin-dashboard");
    } else if (data.message === "Login successful") {
      navigate("/dashboard");
    }
    // If pending or error, just show message
  }

  setUserName('');
  setPassword('');
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

        <h2 className="text-3xl font-bold text-center mb-6">
          Login
        </h2>

        <form onSubmit={handleLogin} className="space-y-4">

          <input value={username} onChange={(e) => setUserName(e.target.value)} placeholder="Username" className="w-full p-2 border" />

          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full p-2 border" />

          <button className="w-full bg-green-600 text-white p-2">
            Login
          </button>

          <p className="text-center text-red-600 font-medium">
            {message}{" "}

            {/* {message && (
              <p className="text-red-600 text-center">
                {message}
              </p>
            )} */}
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;