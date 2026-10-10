import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Admin.css";

const API_URL = "https://the-care.onrender.com";
// const API_URL = "http://localhost:5000";

const Admin = () => {
    const navigate = useNavigate();

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            const token = localStorage.getItem("token");

            // No token
            if (!token) {
                navigate("/admin-login", { replace: true });
                return;
            }

            const response = await fetch(
                `${API_URL}/api/bookings`,
                {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            console.log("Bookings Response:", data);

            if (response.ok && data.success) {
                setBookings(data.bookings || []);
            } else {
                console.log("Unauthorized:", data);

                alert(
                    data.message ||
                    "Unauthorized Access"
                );

                localStorage.removeItem("token");

                navigate("/admin-login", {
                    replace: true,
                });
            }
        } catch (error) {
            console.error(
                "Fetch Bookings Error:",
                error
            );

            alert("Server Error");
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        localStorage.removeItem("token");

        navigate("/", {
            replace: true,
        });
    };

    const deleteBooking = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this booking?"
        );

        if (!confirmDelete) return;

        try {
            const token = localStorage.getItem("token");

            if (!token) {
                navigate("/admin-login", {
                    replace: true,
                });
                return;
            }

            const response = await fetch(
                `${API_URL}/api/bookings/${id}`,
                {
                    method: "DELETE",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            console.log("Delete Response:", data);

            if (response.ok && data.success) {
                alert(
                    data.message ||
                    "Booking Deleted Successfully"
                );

                setBookings((prevBookings) =>
                    prevBookings.filter(
                        (booking) =>
                            booking._id !== id
                    )
                );
            } else {
                alert(
                    data.message ||
                    "Delete Failed"
                );
            }
        } catch (error) {
            console.error(
                "Delete Booking Error:",
                error
            );

            alert("Server Error");
        }
    };

    return (
        <div className="admin-container">
            <div className="admin-header">
                <h1>Admin Panel</h1>

                <button
                    className="logout-btn"
                    onClick={logout}
                >
                    Logout
                </button>
            </div>

            {loading ? (
                <h2 className="loading">
                    Loading Bookings...
                </h2>
            ) : bookings.length === 0 ? (
                <h2 className="empty">
                    No Bookings Found
                </h2>
            ) : (
                <div className="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Phone</th>
                                <th>Address</th>
                                <th>Service</th>
                                <th>Date</th>
                                <th>Delete</th>
                            </tr>
                        </thead>

                        <tbody>
                            {bookings.map((booking) => (
                                <tr key={booking._id}>
                                    <td>
                                        {booking.name}
                                    </td>

                                    <td>
                                        {booking.phone}
                                    </td>

                                    <td>
                                        {booking.address}
                                    </td>

                                    <td>
                                        {booking.service}
                                    </td>

                                    <td>
                                        {booking.createdAt
                                            ? new Date(
                                                booking.createdAt
                                            ).toLocaleDateString()
                                            : "N/A"}
                                    </td>

                                    <td>
                                        <button
                                            className="delete-btn"
                                            onClick={() =>
                                                deleteBooking(
                                                    booking._id
                                                )
                                            }
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default Admin;