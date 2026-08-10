import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.router.js";
import errorHandler from "./middleware/error.middleware.js";
import chatRouter from "./routes/chat.routes.js";
import cors from "cors";
// import morgan from "morgan";

const app = express();

// Middleware
// app.use(morgan("dev"));
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.CLIENT_BASE_URL || "http://localhost:5173",
    credentials: true,
  }),
);

// Routes
app.use("/api/auth", authRouter);
app.use("/api/chats", chatRouter);

app.get("/api/health", (req, res) => {
  res.json({ message: "Fit" });
});

// Error handling middleware
app.use(errorHandler);

export default app;
