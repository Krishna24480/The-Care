const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
const auth = require("./middleware/auth");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));  

console.log("ENV Loaded:", {
    mongo: !!process.env.MONGO_URI,
    admin: !!process.env.ADMIN_EMAIL,
    password: !!process.env.ADMIN_PASSWORD,
    jwt: !!process.env.JWT_SECRET,
});

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("✅ MongoDB Connected");
        console.log("📂 Database:", mongoose.connection.name);

        app.listen(PORT, () => {
            console.log(`🚀 Server Running on Port ${PORT}`);
        });
    } catch (err) {
        console.error("❌ MongoDB Connection Error");
        console.log(process.env.MONGO_URI);
        console.error(err.message);
        process.exit(1);
    }
}

mongoose.connection.on("connected", () => {
    console.log("🟢 Mongoose Connected");
});

mongoose.connection.on("error", (err) => {
    console.error("🔴 Mongoose Error:", err.message);
});

mongoose.connection.on("disconnected", () => {
    console.log("🟡 Mongoose Disconnected");
});

const bookingSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        phone: {
            type: String,
            required: true,
            trim: true,
            match: /^[0-9]{10}$/,
        },
        address: {
            type: String,
            required: true,
            trim: true,
        },
        service: {
            type: String,
            required: true,
            trim: true,
        },
    },
    {
        timestamps: true,
    }
);

const Booking = mongoose.model("Booking", bookingSchema);

app.get("/", (req, res) => {
    res.send("🚀 API Running...");
});

app.post("/api/bookings", async (req, res) => {
    try {
        const { name, phone, address, service } = req.body;

        if (!name || !phone || !address || !service) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        const booking = await Booking.create({
            name,
            phone,
            address,
            service,
        });

        res.status(201).json({
            success: true,
            message: "Booking Saved Successfully",
            booking,
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
});

app.get("/api/bookings", auth, async (req, res) => {
    try {
        const bookings = await Booking.find().sort({
            createdAt: -1,
        });

        res.status(200).json({
            success: true,
            bookings,
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
});

app.delete("/api/bookings/:id", auth, async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid Booking ID",
            });
        }

        const deletedBooking =
            await Booking.findByIdAndDelete(id);

        if (!deletedBooking) {
            return res.status(404).json({
                success: false,
                message: "Booking Not Found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Booking Deleted Successfully",
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
});

app.post("/api/admin/login", (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and Password are required",
            });
        }

        if (email !== process.env.ADMIN_EMAIL) {
            return res.status(401).json({
                success: false,
                message: "Invalid Email",
            });
        }

        if (password !== process.env.ADMIN_PASSWORD) {
            return res.status(401).json({
                success: false,
                message: "Invalid Password",
            });
        }

        const token = jwt.sign(
            { email },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d",
            }
        );

        res.status(200).json({
            success: true,
            token,
            message: "Login Successful",
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
});

app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(500).json({
        success: false,
        message: "Internal Server Error",
    });
});

connectDB();

process.on("SIGINT", async () => {
    await mongoose.connection.close();

    console.log("🛑 MongoDB Connection Closed");

    process.exit(0);
});