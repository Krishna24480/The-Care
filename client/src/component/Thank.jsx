import React from "react";
import "./Thank.css";
import { Link } from "react-router-dom";

const Thank = () => {
    return (
        <div className="thankyou-container">
            <div className="thankyou-card">
                <div className="check-icon">✓</div>

                <h1>Thank You!</h1>

                <p>
                    Your booking has been submitted successfully.
                    Our team will contact you soon.
                </p>

                <Link to="/">
                    <button>Go To Home</button>
                </Link>
            </div>
        </div>
    );
};

export default Thank;