# 🚀 Code Reviewer

An  code review application that analyzes source code, detects potential issues, suggests improvements, and recommends best practices using Google's Gemini API.

## 🌐 Live Demo

**Frontend:** (https://code-reviewer-site.vercel.app/)

**Backend:** (https://code-reviewer-site.onrender.com)

---


## ✨ Features

- 📝 Interactive code editor
- 🤖 AI-powered code review using Gemini API
- ⚡ Instant suggestions and improvements
- 🎨 Syntax highlighting
- 📋 Copy review output
- 🌐 Fully responsive UI
- ☁️ Deployed frontend and backend

---

## 🛠️ Tech Stack

### Frontend
- React
- Vite
- Axios
- PrismJS
- React Simple Code Editor
- React Markdown

### Backend
- Node.js
- Express.js
- Gemini API (@google/genai)
- CORS
- dotenv

### Deployment
- Vercel (Frontend)
- Render (Backend)

---

## 📂 Project Structure

```
AI-Code-Reviewer/
│
├── Frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── Backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── services/
│   │   └── app.js
│   │
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/yourusername/AI-Code-Reviewer.git

cd AI-Code-Reviewer
```

---

## Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file.

```env
GOOGLE_GEMINI_KEY=your_api_key
```

Start the backend.

```bash
npm start
```

---

## Frontend Setup

```bash
cd Frontend
npm install
```

Create a `.env` file.

```env
VITE_API_URL=https://code-reviewer-site.onrender.com
```

Start the frontend.

```bash
npm run dev
```

---

## 🚀 Deployment

### Backend
- Render

### Frontend
- Vercel

Environment Variables

Backend

```env
GOOGLE_GEMINI_KEY=your_api_key
```

Frontend

```env
VITE_API_URL=https://your-render-url.onrender.com
```

---

## 📌 API Endpoint

### Review Code

**POST**

```
/ai/get-review
```

Request

```json
{
  "code": "function sum(){ return 1+1; }"
}
```

Response

```text
The function works correctly.
Consider adding a semicolon.
Use meaningful function names.
```

---

## 📈 Future Improvements

- Authentication
- Review history
- Multiple programming language support
- Download review as PDF
- Dark/Light mode
- AI explanation mode
- Code complexity analysis

---

## 👩‍💻 Author

**Aditi Pallai**

GitHub: https://github.com/yourusername

LinkedIn: https://linkedin.com/in/yourprofile

---

## ⭐ If you found this project useful, consider giving it a star!
