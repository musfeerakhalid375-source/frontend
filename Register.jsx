import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {

    const [username, setUserName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!username || !email || !password) {
            setMessage("Please fill all fields");
            return;
        }
        const usernameRegex = /^[A-Za-z]+$/;
    if (!usernameRegex.test(username)) {
        setMessage("Username must contain only letters (A-Z)");
        return;
    }

        const userData = { username, email, password };

        const res = await fetch("http://localhost:5000/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(userData)
        });

        const data = await res.json();
        setMessage(data.message);

        if (res.ok) {
            setTimeout(() => {
                navigate("/login");
            },);
        }

        setUserName('');
        setEmail('');
        setPassword('');
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

                <h2 className="text-3xl font-bold text-center mb-6">
                    Register
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <input type="text" value={username} onChange={(e) => setUserName(e.target.value)} placeholder="Username" className="w-full p-2 border" />

                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full p-2 border" />

                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full p-2 border" />

                    <button className="w-full bg-blue-600 text-white p-2">
                        Register
                    </button>

{message && <p className="text-center text-green-600">{message}</p>}
                </form>
            </div>
        </div>
    );
}

export default Register;