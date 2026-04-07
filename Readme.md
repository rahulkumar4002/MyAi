# 🤖 MyAI — Full Stack AI Chat Application (Groq + JWT + MongoDB)

MyAI is a **full-stack AI chat application** where users can **sign up, log in, and chat with an AI assistant** powered by **Groq (Llama-3.1)**.
The app stores conversations in MongoDB and secures APIs using **JWT authentication with cookies**.

---

# 🚀 Features

### 🔐 Authentication

* User Signup
* User Login
* JWT authentication
* HttpOnly cookie security
* Protected routes
* Logout

### 🤖 AI Chat

* Groq AI (Llama-3.1-8b-instant)
* Real-time chat UI
* Markdown rendering
* Typing indicator
* Error handling

### 💾 Chat History

* Save user prompts
* Save AI responses
* MongoDB storage
* User-based conversation

### 🎨 UI Features

* Chat bubbles
* AI typing animation
* Enter to send message
* Loading state
* Protected chat route

---

# 🛠 Tech Stack

## Frontend

* React
* Axios
* React Markdown
* React Router
* Context API
* Vite

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* Cookie Parser
* Groq AI API

---

# 🏗 Architecture

User
↓
React Frontend
↓
Express API
↓
JWT Middleware
↓
Groq AI
↓
MongoDB

---

# 📁 Project Structure

```
MYAI
│
├── backend
│   ├── controllers
│   │   ├── user.controller.js
│   │   └── promt.controller.js
│   │
│   ├── middleware
│   │   └── promt.middleware.js
│   │
│   ├── model
│   │   ├── user.model.js
│   │   └── promt.model.js
│   │
│   ├── routes
│   │   ├── user.route.js
│   │   └── Promt.route.js
│   │
│   ├── config.js
│   └── index.js
│
├── frontend
│   └── chat-ui
│       ├── components
│       │   ├── Chat.jsx
│       │   └── ChatWindow.jsx
│       │
│       ├── context
│       │   └── AuthContext.jsx
│       │
│       ├── api
│       │   └── api.js
│       │
│       └── App.jsx
```

---

# ⚙️ Installation

## 1. Clone Repository

```bash
git clone https://github.com/yourusername/myai.git
cd myai
```

---

# 🚀 Backend Setup

```
cd backend
npm install
npm start
```

Backend runs on:

```
http://localhost:3000
```

---

# 🚀 Frontend Setup

```
cd frontend/chat-ui
npm install
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

# 🔐 Environment Variables

Create `.env` file inside backend

```
MONGO_URI=your_mongodb_connection
JWT_PASSWORD=your_jwt_secret
GROQ_API_KEY=your_groq_api_key
PORT=3000
```

---

# 🔌 API Endpoints

## Auth Routes

### Signup

POST /api/v1/user/signup

### Login

POST /api/v1/user/login

### Logout

POST /api/v1/user/logout

---

## AI Chat

POST /api/v1/MyAi/Promt

Request:

```
{
  "prompt": "Explain recursion"
}
```

Response:

```
{
  "success": true,
  "reply": "Recursion is..."
}
```

---

# 🔐 Authentication Flow

1. User login
2. JWT generated
3. Token stored in cookie
4. Middleware verifies token
5. Chat API protected

---

# 🤖 AI Flow

User Prompt
↓
Save to MongoDB
↓
Send to Groq AI
↓
Receive response
↓
Save AI reply
↓
Return to frontend

---

# ✨ UI Features

* Chat bubbles
* Markdown support
* AI typing indicator
* Auto scroll
* Loading state
* Error handling

---

# 🚀 Future Improvements

* Streaming responses
* Chat history sidebar
* Dark mode
* Code highlighting
* Multi-model support
* Voice input
* Chat export
* Prompt templates

---

# 👨‍💻 Author

Rahul Kumar

---

# ⭐ Support

If you like this project, give it a ⭐ on GitHub.

---

# 📜 License

MIT License
