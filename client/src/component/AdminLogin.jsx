import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminLogin.css";

// Backend URL
const API_URL = "https://the-care.onrender.com";
// const API_URL = "http://localhost:5000";

const AdminLogin = () => {
    const navigate = useNavigate();

    const [data, setData] = useState({
        email: "",
        password: "",
    });

    useEffect(() => {
        setData({
            email: "",
            password: "",
        });
    }, []);

    const handleChange = (e) => {
        setData((prevData) => ({
            ...prevData,
            [e.target.name]: e.target.value,
        }));
    };

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(`${API_URL}/api/admin/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            const result = await response.json();

            if (response.ok) {
                // Save token
                localStorage.setItem("token", result.token);

                // Clear form
                setData({
                    email: "",
                    password: "",
                });

                // Redirect to admin dashboard
                navigate("/admin");
            } else {
                alert(result.message || "Login failed");
            }
        } catch (error) {
            console.error("Login Error:", error);
            alert("Server Error. Please try again later.");
        }
    };

    return (
        <div className="login-container">
            <form
                className="login-form"
                onSubmit={handleLogin}
                autoComplete="off"
            >
                <h2>Admin Login</h2>

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={data.email}
                    onChange={handleChange}
                    autoComplete="off"
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={data.password}
                    onChange={handleChange}
                    autoComplete="off"
                    required
                />

                <button type="submit">
                    Login
                </button>
            </form>
        </div>
    );
};

export default AdminLogin;