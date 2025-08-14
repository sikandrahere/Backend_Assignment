#  Backend Assignment 

This document provides an overview of  the Backend Assignment. The application consists of a backend API built with Node.js, Express, and Prisma, and a frontend user interface built with React . The application showcases data retrieval and display functionalities from both MongoDB and MySQL databases.

## Project Structure

The project is structured into two main directories:

*   `server/`: Contains the backend API code.
*   `client/`: Contains the frontend application code.

## Server (Backend)

The `server/` directory contains the code for the backend API.

### Technologies Used

*   **Node.js:** JavaScript runtime environment.
*   **Express:** Web application framework for Node.js.
*   **Prisma:** ORM for interacting with both MongoDB and MySQL databases.
*   **dotenv:** For managing environment variables.
*   **crypto-js:** For data encryption.
*   **MySQL:** Relational database.
*   **MongoDB:** NoSQL database.

### Setup and Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/sikandrahere/Backend_Assignment.git
    ```

2.  **Navigate to the server directory:**

    ```bash
    cd server
    ```

3.  **Install dependencies:**

    ```bash
    npm install
    ```

4.  **Configure environment variables:**

    *   Create a `.env` file in the `server/` directory.
    *   Define the following environment variables:

        ```
        MYSQL_DATABASE_URL="mysql://root:your_password@localhost:3306/your_database"
        MONGODB_DATABASE_URL="mongodb+srv://your_username:your_password@your_cluster.mongodb.net/your_database?retryWrites=true&w=majority&appName=YourAppName"
        SECRET_KEY="your_secret_key"
        PORT=3000
        ```

        Replace the placeholder values with your actual database credentials and a strong secret key.

5.  **Run Prisma migrations:**

    ```bash
    npx prisma migrate dev --name init --schema=src/prisma/mysql.prisma
    npx prisma migrate dev --name init --schema=src/prisma/mongodb.prisma
    ```

    This will create the necessary tables and collections in your databases based on the Prisma schemas.

5.  **Seed the databases (optional):**

    ```bash
    npm run seed:mongodb
    npm run seed:mysql
    ```


6.  **Start the server:**

    ```bash
    npm run dev
    ```

    This will start the backend API server, typically running on `http://localhost:3000` (or the port specified in your `.env` file).

### API Endpoints

*   `GET /mongodb-products`: Retrieves all products from the MongoDB database.
*   `GET /mongodb-products/:id`: Retrieves a single product from MongoDB by ID.
*   `GET /mysql-products`: Retrieves all products from the MySQL database.
*   `GET /mysql-products/:id`: Retrieves a single product from MySQL by ID.

## Client (Frontend)

The `client/` directory contains the code for the frontend application.

### Technologies Used

*   **React:** A JavaScript library for building user interfaces.
*   **Vite:** A build tool that provides a fast and lean development experience for modern web projects.
*   **Axios:** Promise-based HTTP client for making API requests.
*   **CSS:** Styling components.

### Setup and Installation

1.  **Navigate to the client directory:**

    ```bash
    cd client
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Configure environment variables:**

    *   Create a `.env` file in the `client/` directory.
    *   Define the following environment variable:

        ```
        VITE_SECRET_KEY=your-secret-key
        ```

        Replace the placeholder value with the URL of your backend API server. **Note:** When using Vite, environment variables need to be prefixed with `VITE_`.

4.  **Start the development server:**

    ```bash
    npm run dev
    ```

    This will start the Vite development server, typically running on `http://localhost:5173`.



