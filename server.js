const express = require("express")
const cors = require("cors")
const helmet = require("helmet")
const rateLimit = require("express-rate-limit")
require("dotenv").config()

const { testConnection } = require("./config/database")
const schoolRoutes = require("./routes/schoolRoutes")
const { errorHandler, notFoundHandler } = require("./middleware/errorHandler")

const app = express()
const PORT = process.env.PORT || 3000

// Security middleware
app.use(helmet())

// CORS configuration
app.use(
  cors({
    origin:
      process.env.NODE_ENV === "production"
        ? ["https://yourdomain.com"]
        : ["http://localhost:3000", "http://localhost:3001"],
    credentials: true,
  }),
)

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: {
    success: false,
    message: "Too many requests from this IP, please try again later.",
  },
})
app.use(limiter)

// Body parsing middleware
app.use(express.json({ limit: "10mb" }))
app.use(express.urlencoded({ extended: true, limit: "10mb" }))

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "School Management API is running",
    timestamp: new Date().toISOString(),
    version: "1.0.0",
  })
})

// API routes
app.use("/api", schoolRoutes)

// Root endpoint
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to School Management API",
    version: "1.0.0",
    endpoints: {
      health: "/health",
      addSchool: "POST /api/addSchool",
      listSchools: "GET /api/listSchools?latitude={lat}&longitude={lon}",
    },
    documentation: "Please refer to the Postman collection for API documentation",
  })
})

// 404 handler
app.use(notFoundHandler)

// Global error handler
app.use(errorHandler)

// Start server
const startServer = async () => {
  try {
    // Test database connection
    const dbConnected = await testConnection()
    if (!dbConnected) {
      console.error("Failed to connect to database. Please check your configuration.")
      process.exit(1)
    }

    app.listen(PORT, () => {
      console.log(` Server is running on port ${PORT}`)
      console.log(` Environment: ${process.env.NODE_ENV || "development"}`)
      console.log(` Health check: http://localhost:${PORT}/health`)
      console.log(` API Base URL: http://localhost:${PORT}/api`)
    })
  } catch (error) {
    console.error("Failed to start server:", error.message)
    process.exit(1)
  }
}

// Handle unhandled promise rejections
process.on("unhandledRejection", (err) => {
  console.error("Unhandled Promise Rejection:", err)
  process.exit(1)
})

// Handle uncaught exceptions
process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception:", err)
  process.exit(1)
})

startServer()
