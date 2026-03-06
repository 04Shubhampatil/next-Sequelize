# Sequelize Node.js CRM Example

A simple CRM backend built with **Express.js**, **Sequelize ORM**, and **MySQL**.

---

## 📌 Project Features

- **CRUD Operations**: Create, Read, Update, and Delete users.
- **Sequelize ORM**: Simplified database interactions and schema management.
- **RESTful API**: Clean and standard API endpoints.
- **Modern JavaScript**: Uses ES Modules (`import`/`export`).

---

## 📂 Project Structure

```text
sequlize-node/
├── models/           # Sequelize models (User)
├── public/           # Static files (Frontend UI)
├── .env              # Environment variables
├── index.js          # Main entry point (Express server)
├── package.json      # Dependencies and scripts
└── Readmi.md         # Project documentation
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository
```bash
git clone <repository-url>
cd sequlize-node
```

### 2️⃣ Install Dependencies
```bash
npm install
```

### 3️⃣ Configure Environment Variables
Create a `.env` file in the root directory and add your MySQL credentials:

```env
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=sequelize
DB_HOST=127.0.0.1
```

### 4️⃣ Database Setup
Manually create the database in MySQL:

```sql
CREATE DATABASE sequelize;
```

### 5️⃣ Run the Application
Start the development server with **nodemon**:

```bash
npm run dev
```

The server will be running at `http://localhost:3000`.

---

## 🚀 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| **GET** | `/` | Serve the main UI |
| **GET** | `/users` | Get all users |
| **GET** | `/users/:id` | Get a single user by ID |
| **POST** | `/users` | Create a new user |
| **PUT** | `/users/:id` | Update an existing user |
| **DELETE** | `/users/:id` | Delete a user |

---

## 🛠 Technologies Used

- **Node.js**: Runtime environment.
- **Express.js**: Web framework.
- **Sequelize**: Promise-based Node.js ORM for MySQL.
- **MySQL**: Relational database.
- **Nodemon**: Auto-restarts server during development.

---

## 📄 License
This project is open-source.
