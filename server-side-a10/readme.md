# Visa Navigator Backend

This repository contains the backend implementation for the **Visa Navigator Portal**, a project designed to simplify the process of managing visa information, applications, and user data. It provides robust APIs to handle visa-related operations using Express.js and MongoDB.

## Features

- **User Management:** 
  - Add and retrieve user data.
- **Visa Management:** 
  - Add, update, fetch, and delete visa details.
- **Visa Application Management:** 
  - Submit and manage visa applications, including cancellation.
- **Database Integration:** 
  - Securely interacts with MongoDB for data storage and retrieval.
- **Environment Variables:** 
  - Keeps sensitive credentials like MongoDB URI and API keys hidden.

## APIs

### User Routes
- **POST /users**
  - Add a new user.
- **GET /users**
  - Fetch all users.

### Visa Routes
- **GET /visa**
  - Fetch all visas or filter by user email.
  - Supports limiting the number of visas returned.
- **POST /visa**
  - Add a new visa.
- **GET /visa/:id**
  - Fetch visa details by ID.
- **PUT /visa/:id**
  - Update visa details by ID.
- **DELETE /visa/:id**
  - Delete a visa by ID.

### Application Routes
- **POST /application**
  - Submit a new visa application.
- **GET /application**
  - Fetch all visa applications.
- **DELETE /application/:id**
  - Delete a visa application by ID.

## Technologies Used
- **Express.js:** Framework for building the backend.
- **MongoDB:** Database for storing visa, user, and application data.
- **dotenv:** For managing environment variables.
- **cors:** To enable Cross-Origin Resource Sharing.

