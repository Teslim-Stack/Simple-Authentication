Simple Authentication App

A full-stack authentication system built with **Express.js**, **JWT**, and **bcrypt**, featuring user registration, login, and password reset functionality. Includes a responsive frontend form for seamless user interaction.

---

### 🚀 Features

- **User Registration**: Create new accounts with secure password hashing
- **Login Authentication**: Validate credentials and issue JWT tokens
- **Forgot Password**: Reset password via secure token-based flow
- **Frontend Form**: Simple and responsive UI for user actions
- **Secure Backend**: Built with Express.js, bcrypt, and JWT

---

### 🧰 Tech Stack

| Layer     | Tools Used                          |
|-----------|-------------------------------------|
| Backend   | Express.js, JWT, bcrypt             |
| Frontend  | HTML, CSS, JavaScript               |
| Database  | MongoDB
| Dev Tools | Node.js, npm, Git                   |

---

### Installation

1. **Clone the repo**

   ```bash
   git clone https://github.com/Teslim-Stack/Simple-Authentication.git
   cd Simple-Authentication
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the root directory:

   ```env
   PORT=8000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   ```

4. **Run the app**

   ```bash
   npm start
   ```

---

### 🧪 API Endpoints

| Method | Endpoint              | Description              |
|--------|-----------------------|--------------------------|
| POST   | `/api/register`       | Register a new user      |
| POST   | `/api/login`          | Authenticate user        |
| PUT   | `/api/update-password` | Reset password with token|

---

### 🙌 Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you'd like to change.
