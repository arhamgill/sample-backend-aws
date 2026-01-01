import express, { Application, Request, Response } from "express";
import cors from "cors";
import { CONFIG } from "./config";
import { connectDB } from "./config/database";
import userRoutes from "./routes/userRoutes";

const app: Application = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check route
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Sample Backend API is running!",
    timestamp: new Date().toISOString(),
  });
});

// Test route
app.get("/api/health", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Server is healthy",
    environment: CONFIG.NODE_ENV,
  });
});

// API Routes
app.use("/api/users", userRoutes);

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Start server
const startServer = async () => {
  try {
    // Connect to MongoDB
    await connectDB();

    // Start listening
    app.listen(CONFIG.PORT, () => {
      console.log(`Server is running on port ${CONFIG.PORT}`);
      console.log(`Environment: ${CONFIG.NODE_ENV}`);
      console.log(`Health check: http://localhost:${CONFIG.PORT}/api/health`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();

export default app;
