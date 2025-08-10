// Global error handling middleware
const errorHandler = (err, req, res, next) => {
  console.error("Error:", err)

  // Joi validation error
  if (err.isJoi) {
    return res.status(400).json({
      success: false,
      message: "Validation error",
      errors: err.details.map((detail) => ({
        field: detail.path.join("."),
        message: detail.message,
      })),
    })
  }

  // MySQL errors
  if (err.code) {
    switch (err.code) {
      case "ER_DUP_ENTRY":
        return res.status(409).json({
          success: false,
          message: "Duplicate entry found",
        })
      case "ER_NO_SUCH_TABLE":
        return res.status(500).json({
          success: false,
          message: "Database table not found",
        })
      case "ECONNREFUSED":
        return res.status(500).json({
          success: false,
          message: "Database connection failed",
        })
      default:
        return res.status(500).json({
          success: false,
          message: "Database error occurred",
        })
    }
  }

  // Default error
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal server error",
  })
}

// 404 handler
const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  })
}

module.exports = {
  errorHandler,
  notFoundHandler,
}
