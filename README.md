# School Management API

A comprehensive Node.js API system for managing school data with proximity-based sorting functionality.

## Features

-  Add new schools with validation
-  List schools sorted by proximity to user location
-  MySQL database integration
-  Input validation and error handling
-  Security middleware (Helmet, CORS, Rate limiting)
-  Professional logging and error handling
-  Distance calculation using Haversine formula

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MySQL
- **Validation**: Joi
- **Security**: Helmet, CORS, Rate Limiting

## Installation

1. **Clone the repository**
\`\`\`bash
git clone <repository-url>


2. **Install dependencies**
\`\`\`bash
npm install
\`\`\`

3. **Environment Setup**
Create a `.env` file in the root directory:
\`\`\`env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=school_management
DB_PORT=3306
PORT=3000
NODE_ENV=development
\`\`\`

4. **Database Setup**
\`\`\`bash
npm run setup-db
\`\`\`

5. **Start the server**
\`\`\`bash
# Development mode
npm run dev

# Production mode
npm start
\`\`\`

## API Endpoints

### 1. Add School
- **Endpoint**: `POST /api/addSchool`
- **Description**: Add a new school to the database
- **Request Body**:
\`\`\`json
{
  "name": "Delhi Public School",
  "address": "Sector 45, Gurgaon, Haryana",
  "latitude": 28.4595,
  "longitude": 77.0266
}
\`\`\`

### 2. List Schools
- **Endpoint**: `GET /api/listSchools`
- **Description**: Get all schools sorted by proximity to user location
- **Query Parameters**:
  - `latitude` (required): User's latitude
  - `longitude` (required): User's longitude
- **Example**: `/api/listSchools?latitude=28.6139&longitude=77.2090`

## Database Schema

\`\`\`sql
CREATE TABLE schools (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(500) NOT NULL,
    latitude FLOAT(10, 6) NOT NULL,
    longitude FLOAT(10, 6) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
\`\`\`

## Validation Rules

### Add School
- **name**: Required, 2-255 characters
- **address**: Required, 5-500 characters
- **latitude**: Required, number between -90 and 90
- **longitude**: Required, number between -180 and 180

### List Schools
- **latitude**: Required, number between -90 and 90
- **longitude**: Required, number between -180 and 180

## Error Handling

The API includes comprehensive error handling for:
- Validation errors
- Database connection issues
- Duplicate entries
- Invalid coordinates
- Rate limiting
- Server errors

## Security Features

- **Helmet**: Security headers
- **CORS**: Cross-origin resource sharing
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **Input Validation**: Joi schema validation
- **SQL Injection Protection**: Parameterized queries

## Testing

Use the provided Postman collection to test the APIs:

1. Import the collection into Postman
2. Set up environment variables if needed
3. Test both endpoints with various scenarios

## Deployment

-Render


