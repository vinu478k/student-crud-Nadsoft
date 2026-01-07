# Student Management API

A Node.js Express application for managing student records with PostgreSQL database integration.

## Project Structure

```
.
├── config/
│   └── db.js              # Database configuration
├── controllers/
│   └── student.controller.js  # Business logic for student operations
├── routes/
│   └── student.router.js  # API route definitions
├── server.js              # Express server setup
├── package.json           # Project dependencies
└── .env                   # Environment variables
```

## Features

- **Add Students**: Create new student records with marks
- **Get All Students**: Retrieve paginated list of students
- **Get Student**: Fetch a specific student by ID
- **Update Student**: Modify student information
- **Delete Student**: Remove a student record

## Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v10 or higher)
- npm

## Installation

1. Clone the repository
2. Install dependencies:
   ```sh
   npm install
   ```

## Configuration

Update the database credentials in `config/db.js`:

```javascript
const pool = new Pool({
  user: "your_username",
  database: "your_database",
  password: "your_password",
  port: 5432,
  host: "localhost",
});
```

## Running the Server

Start the application:

```sh
node server.js
```

The server will run on `http://localhost:3000`

## API Endpoints

### Students

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /students | Add a new student |
| GET | /students | Get all students (paginated) |
| GET | /students/:id | Get a specific student |
| PUT | /students/:id | Update a student |
| DELETE | /students/:id | Delete a student |

### Query Parameters

- `page` (GET /students): Page number (default: 1)
- `limit` (GET /students): Records per page (default: 5)

### Request Body Example

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 20,
  "marks": [
    {
      "subject": "Math",
      "marks": 85
    },
    {
      "subject": "English",
      "marks": 90
    }
  ]
}
```

## Dependencies

- **express**: Web framework
- **pg**: PostgreSQL client
- **nodemon**: Auto-restart development server
- **winston**: Logging library

## Error Handling

- `400`: Duplicate email
- `404`: Student not found
- `500`: Internal server error

## License

ISC