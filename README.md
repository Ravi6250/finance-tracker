# MERN Stack - Personal Finance Tracker

A full-stack personal finance tracking application built with the MERN stack (MongoDB, Express.js, React.js, Node.js). This project was created as a skills assignment and demonstrates full CRUD functionality.

## Features

*   **Dashboard View:** A clear, at-a-glance summary of total income, expenses, and current balance.
*   **Full CRUD Operations:** Users can easily Create, Read, Update, and Delete financial transactions.
*   **Responsive UI:** The user interface is built with Chakra UI for a clean and modern look on all devices.
*   **Form Validation:** The transaction form includes client-side validation to ensure data integrity.
*   **REST API:** A well-structured backend API built with Node.js and Express, connected to a MongoDB database.

## Tech Stack

- **Frontend:** React.js, React Router, Chakra UI, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose ODM

---

## Local Setup and Installation

To run this project on your local machine, please follow these instructions carefully.

### Prerequisites

- Node.js (v18 or later is recommended)
- npm (Node Package Manager)
- A free MongoDB Atlas account or a local MongoDB instance.

### 1. Backend Setup

```bash
# Step 1: Navigate to the backend directory
cd backend

# Step 2: Install all required dependencies
npm install

# Step 3: Create a .env file in the /backend directory.
# You need to add your MongoDB connection string to this file.
# MONGO_URI=your_mongodb_connection_string_here
# PORT=5000

# Step 4: Start the backend server
npm run dev
```
The backend server will now be running on `http://localhost:5000`.

### 2. Frontend Setup

```bash
# Step 1: Open a new terminal and navigate to the frontend directory
cd frontend

# Step 2: Install all required dependencies
npm install

# Step 3: Start the React development server
npm start
```
The frontend application will automatically open in your browser at `http://localhost:3000`.

---

## API Endpoints

The backend provides the following REST API endpoints:

*   `GET /api/transactions`: Retrieve all transactions.
*   `POST /api/transactions`: Create a new transaction.
*   `PUT /api/transactions/:id`: Update an existing transaction by its ID.
*   `DELETE /api/transactions/:id`: Delete a transaction by its ID.

---

## Fair Use of AI Policy

AI (Gemini) was used for step-by-step guidance, code generation, and debugging throughout the project development process.