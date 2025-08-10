const { pool } = require("../config/database")
const { schoolSchema, locationSchema } = require("../utils/validation")
const { sortSchoolsByDistance } = require("../utils/distance")

/**
 * Add a new school
 * POST /addSchool
 */
const addSchool = async (req, res, next) => {
  try {
    // Validate request body
    const { error, value } = schoolSchema.validate(req.body)
    if (error) {
      error.isJoi = true
      return next(error)
    }

    const { name, address, latitude, longitude } = value

    // Check if school with same name and address already exists
    const [existingSchools] = await pool.execute("SELECT id FROM schools WHERE name = ? AND address = ?", [
      name,
      address,
    ])

    if (existingSchools.length > 0) {
      return res.status(409).json({
        success: false,
        message: "School with this name and address already exists",
      })
    }

    // Insert new school
    const [result] = await pool.execute(
      "INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)",
      [name, address, latitude, longitude],
    )

    // Fetch the created school
    const [newSchool] = await pool.execute("SELECT * FROM schools WHERE id = ?", [result.insertId])

    res.status(201).json({
      success: true,
      message: "School added successfully",
      data: {
        id: newSchool[0].id,
        name: newSchool[0].name,
        address: newSchool[0].address,
        latitude: newSchool[0].latitude,
        longitude: newSchool[0].longitude,
        created_at: newSchool[0].created_at,
      },
    })
  } catch (error) {
    next(error)
  }
}

/**
 * List schools sorted by proximity
 * GET /listSchools
 */
const listSchools = async (req, res, next) => {
  try {
    // Validate query parameters
    const { error, value } = locationSchema.validate({
      latitude: Number.parseFloat(req.query.latitude),
      longitude: Number.parseFloat(req.query.longitude),
    })

    if (error) {
      error.isJoi = true
      return next(error)
    }

    const { latitude: userLat, longitude: userLon } = value

    // Fetch all schools from database
    const [schools] = await pool.execute("SELECT id, name, address, latitude, longitude FROM schools ORDER BY id")

    if (schools.length === 0) {
      return res.status(200).json({
        success: true,
        message: "No schools found",
        data: [],
        user_location: {
          latitude: userLat,
          longitude: userLon,
        },
      })
    }

    // Sort schools by distance from user location
    const sortedSchools = sortSchoolsByDistance(schools, userLat, userLon)

    res.status(200).json({
      success: true,
      message: "Schools retrieved successfully",
      data: sortedSchools,
      user_location: {
        latitude: userLat,
        longitude: userLon,
      },
      total_schools: sortedSchools.length,
    })
  } catch (error) {
    next(error)
  }
}

module.exports = {
  addSchool,
  listSchools,
}
