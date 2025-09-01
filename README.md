# 👨‍💻 MERN Stack Candidate Profile Playground

This is a full-stack web application built using the **MERN (MongoDB, Express.js, React.js, Node.js)** stack. It serves as a personal playground to demonstrate my proficiency with MERN stack development by creating a simple candidate profile management system.

-----

## 🌐 Live Demo

You can check out the live version of the application here:

👉 [Live Demo of MERN Profile App](https://mern-profile-app.netlify.app)

-----

## 📝 Resume Link

👉 [Resume Link](https://drive.google.com/file/d/1QTvz5G5G7vfnLR6CJ-ophG92EQTNc251)

-----

## ✨ Features  

  * **RESTful API:** A robust backend API to manage a candidate's profile data.
  * **CRUD Operations:** Full support for **C**reate, **R**ead, **U**pdate, and **D**elete operations on my profile, including personal details, skills, projects, and work experience.
  * **Advanced Querying:** Specialized endpoints for filtering projects by skill, finding top skills, and performing general searches.
  * **Minimalist Frontend:** A simple and intuitive user interface built with **React.js** and styled with **Tailwind CSS**.
  * **Database:** Data is persisted in a **MongoDB** database, with a clear schema design.

-----

## 🚀 Getting Started

### Prerequisites

  * **Node.js** (v18 or higher recommended)
  * **npm** or **yarn**
  * **MongoDB** (Local instance or a cloud-based service like MongoDB Atlas)

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/Omashree/mern-profile-app.git
    cd mern-profile-app
    ```

2.  **Backend Setup:**

    ```bash
    cd backend
    npm install
    ```

3.  **Frontend Setup:**

    ```bash
    cd ../frontend
    npm install
    ```

-----

## 🛠️ Configuration

### Backend

Create a `.env` file in the `backend` directory with the following variables:

```
PORT=5000
MONGO_URL=mongodb://localhost:27017/profile
```

### Frontend

Create a `.env` file in the `frontend` directory with the following variables:

```
VITE_API_URL=http://localhost:5000
```

-----

## 🏃 Running the Application

1.  **Start the Backend Server:**

    ```bash
    cd backend
    node index.js
    ```

    The API will be running at [http://localhost:5000](http://localhost:5000).

2.  **Start the Frontend:**

    ```bash
    cd ../frontend
    npm run dev
    ```

    The frontend will be available at [http://localhost:5173](http://localhost:5173).

-----

## 📂 Project Structure

  * `backend/`: Contains the Express.js server, API endpoints, and database connection.
      * `models/`: Mongoose schemas for the data models.
      * `routes/`: Defines the API endpoints.
      * `schema.md`: A detailed description of the MongoDB schema and indexes.
  * `frontend/`: Contains the React.js application.
      * `src/components/`: Reusable React components.

-----

## 📚 API Endpoints

The following endpoints are available on the backend:

### Profile Management

  * `GET /api/profile`: Get the full candidate profile.
  * `POST /api/profile`: Create/Update the profile.
  * `DELETE /api/profile`: Delete the profile.

### Query Endpoints

  * `GET /api/projects/skill/:skillName`: Get projects filtered by a specific skill.
  * `GET /api/skills/top`: Get a list of top skills (logic can be based on project count or a predefined list).
  * `GET /api/search?q=<query>`: Search for projects, skills, or other profile data.

### Health Check

  * `GET /health`: A simple endpoint to check if the server is running.

-----

## 📝 MongoDB Schema

For a detailed description of the MongoDB collections, schemas, and indexing strategies, please refer to the `schema.md` file.