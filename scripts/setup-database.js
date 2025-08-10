const mysql = require("mysql2/promise")
const fs = require("fs").promises
const path = require("path")
require("dotenv").config()

async function setupDatabase() {
  let connection

  try {
    // Connect to MySQL server (without specifying database)
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || "localhost",
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASSWORD || "",
      port: process.env.DB_PORT || 3306,
      multipleStatements: true,
    })

    console.log("Connected to MySQL server")

    // Read and execute SQL setup script
    const sqlScript = await fs.readFile(path.join(__dirname, "setup-database.sql"), "utf8")

    await connection.execute(sqlScript)
    console.log("Database and tables created successfully")
    console.log(" Sample data inserted")
  } catch (error) {
    console.error(" Database setup failed:", error.message)
    process.exit(1)
  } finally {
    if (connection) {
      await connection.end()
    }
  }
}

// Run setup if called directly
if (require.main === module) {
  setupDatabase()
}

module.exports = setupDatabase
