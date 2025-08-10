const express = require("express")
const { addSchool, listSchools } = require("../controllers/schoolController")

const router = express.Router()

// Add school route
router.post("/addSchool", addSchool)

// List schools route
router.get("/listSchools", listSchools)

module.exports = router
