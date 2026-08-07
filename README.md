
# AI Blog Management Website

A full-stack AI-powered blog management platform built using the **MERN stack**.  
The application allows users to explore blogs while administrators can create, manage, publish, and moderate blog content with the help of AI.

## 🚀 Live Demo

🔗 **Live Website:**  
https://mukundftbl.github.io/Ai-blog-management/

---

## 📌 About The Project

AI Blog Management is a full-stack blogging platform designed to simplify blog creation and management.

The application includes an **AI content generation feature** that can generate blog content from a given topic or title, making the writing process faster and easier.

It also provides an admin dashboard for managing blogs, comments, and website statistics.

---

## ✨ Features

### 👤 User Features

- 📝 Browse published blogs
- 🔍 Search blogs
- 🏷️ Filter blogs by category
- 📖 Read complete blog posts
- 💬 Add comments
- 📱 Responsive design
- ⚡ Fast and modern React interface

### 🔐 Admin Features

- 🔑 Admin authentication
- ➕ Create new blogs
- ✏️ Manage blog content
- 🗑️ Delete blogs
- 📢 Publish/unpublish blogs
- 💬 Manage comments
- ✅ Approve comments
- ❌ Delete comments
- 📊 Admin dashboard
- 📈 View blog and comment statistics

### 🤖 AI Features

- Generate blog content using AI
- Generate content from a blog title/topic
- Reduce the time required to write articles
- AI-generated content can be edited before publishing

### 🖼️ Image Management

- Upload blog images
- Store images using ImageKit
- Optimized image delivery
- WebP image transformation for better performance

---

## 🛠️ Tech Stack

### Frontend

- React.js
- Vite
- React Router
- Context API
- Tailwind CSS
- Axios
- Quill Editor
- Marked

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- REST API

### AI Integration

- AI API integration for blog content generation
- AI-generated content integrated directly into the blog editor

### Cloud & Deployment

- ImageKit — Image storage and optimization
- GitHub — Source code management
- GitHub Pages — Frontend deployment

---

## 📂 Project Structure

```text
Ai-blog-management/
│
├── Blog_app/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
