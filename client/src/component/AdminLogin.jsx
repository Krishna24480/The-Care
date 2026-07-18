import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminLogin.css";

// Backend URL
const API_URL = "https://the-care.onrender.com";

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
        setData({
            ...data,
            [e.target.name]: e.target.value,
        });
    };

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                "http://localhost:5000/api/admin/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(data),
                }
            );

            const result = await response.json();

            if (response.ok) {
                localStorage.setItem("token", result.token);

                setData({
                    email: "",
                    password: "",
                });

                navigate("/admin");
            } else {
                alert(result.message);
            }
        } catch (error) {
            console.log(error);
            alert("Server Error");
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
                    autoComplete="new-email"
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={data.password}
                    onChange={handleChange}
                    autoComplete="new-password"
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
