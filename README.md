# Student-CRUD-API-with-Express-

# Student CRUD API with Express

A simple RESTful API built with Node.js and Express for managing student records.

## Features

- Create a student
- Get all students
- Get a student by matric number
- Update student information
- Delete a student
- Request validation
- Duplicate matric number prevention

## Technologies Used

- Node.js
- Express.js

## Installation

```bash
npm install
```

## Run the project

```bash
npm start
```

or

```bash
node index.js
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /students | Create a student |
| GET | /students | Get all students |
| GET | /students/:id | Get one student |
| PUT | /students/:id | Update a student |
| DELETE | /students/:id | Delete a student |
