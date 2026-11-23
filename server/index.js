import express from "express";
import dotenv from "dotenv";
import { fileURLToPath } from "node:url";
import connectDb from "./config/connectDb.js";
import authRouter from "./routes/auth.route.js";
dotenv.config({ path: fileURLToPath(new URL("./.env", import.meta.url)) });
import cors from "cors";
import cookieParser from "cookie-parser";
import userRouter from "./routes/user.route.js";
import interviewRouter from "./routes/interview.route.js";
import paymentRouter from "./routes/payment.route.js";

const app = express();
const allowedOrigins = [
    process.env.CLIENT_URL,
    "https://aiinterviewer-1client.onrender.com3",
    "http://127.0.0.1:5173",
].filter(Boolean);

app.use(cors({
    origin: allowedOrigins,
    credentials: true
}));


app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
    res.send("AI Interviewer API is running");
});

app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/interview", interviewRouter);
app.use("/api/payment", paymentRouter);


const PORT = process.env.PORT || 5000;
const startServer = async () => {
    try {
        await connectDb();
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Failed to start server:", error.message);
        process.exitCode = 1;
    }
};

startServer();
