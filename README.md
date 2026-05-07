# 🔐 JWT Authentication System

A full-stack authentication and authorization system built using the MERN stack with secure JWT-based login and registration functionality.

This project demonstrates secure user authentication, password hashing, protected routes, session management, and frontend-backend integration using REST APIs.

---

# 🚀 Features

* User Registration & Login
* JWT Authentication
* Password Hashing with bcryptjs
* Protected Routes
* Persistent Login Sessions
* Logout Functionality
* REST API Integration
* MongoDB Database Integration
* Full Stack MERN Architecture
* Responsive Authentication UI

---

# 🛠️ Tech Stack

## Frontend

* React.js
* React Router DOM
* Axios
* CSS

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* bcryptjs
* dotenv

---

# 📂 Project Structure

```bash
jwt-auth-system/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   └── package.json
│
├── .gitignore
└── README.md
```

---

# ⚙️ Installation & Setup

## 1. Clone Repository

```bash
git clone https://github.com/your-username/jwt-auth-system.git
```

---

## 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside backend:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Run backend server:

```bash
npm start
```

---

## 3. Frontend Setup

```bash
cd frontend
npm install
npm start
```

---

# 🔑 Authentication Flow

1. User registers using email and password.
2. Password is securely hashed using bcryptjs.
3. User logs in with valid credentials.
4. Backend generates JWT token.
5. Token is stored in localStorage.
6. Protected routes verify authentication status.
7. Logout removes token and ends session.

---

---

# 📚 Learning Outcomes

Through this project, I learned:

* JWT Authentication & Authorization
* REST API Development
* Password Hashing & Security
* MongoDB Integration
* React Frontend + Express Backend Communication
* Protected Routes & Session Handling
* Full Stack Application Structure
* Backend Debugging & Middleware Handling

---

# 🌟 Future Improvements

* Role-Based Authentication
* Refresh Tokens
* Forgot Password Functionality
* Email Verification
* Deployment on Vercel & Render
* Toast Notifications & Better UI

---

# 👨‍💻 Author

Dushant Thakur

* GitHub: [https://github.com/dushant-glitch](https://github.com/dushant-glitch)

---

# ⭐ If you found this project useful, consider giving it a star.
