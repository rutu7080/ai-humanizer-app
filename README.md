# AI Humanizer App

An AI-powered web application that converts AI-generated text into more natural, human-like writing using Large Language Models.

---

[LIVE ON](https://rutu7080-ai-humanizer-app.vercel.app)


# Features

* Humanize AI-generated text
* FastAPI backend
* React + Vite frontend
* Groq/OpenAI API integration
* Copy-to-clipboard feature
* Responsive UI
* Real-time API communication

---

# Tech Stack

## Frontend

* React
* Vite
* Axios
* Tailwind CSS

## Backend

* FastAPI
* Python
* Groq API / OpenAI API

---

# Project Structure

```bash
ai-humanizer-app/
│
├── frontend/
├── backend/
└── README.md
```

---

# Frontend Setup

## Step 1: Navigate to frontend

```bash
cd frontend
```

## Step 2: Install dependencies

```bash
npm install
```

## Step 3: Start frontend server

```bash
npm run dev
```

Frontend will run on:

```bash
http://localhost:5173
```

---

# Backend Setup

## Step 1: Navigate to backend

```bash
cd backend
```

## Step 2: Install Python dependencies

```bash
pip install -r requirements.txt
```

## Step 3: Create .env file

Inside backend folder create:

```bash
.env
```

Add your API key:

```env
GROQ_API_KEY=your_api_key_here
```

or

```env
OPENAI_API_KEY=your_api_key_here
```

---

## Step 4: Start backend server

```bash
python -m uvicorn app.main:app --reload
```

Backend will run on:

```bash
http://127.0.0.1:8000
```

Swagger API Docs:

```bash
http://127.0.0.1:8000/docs
```

---

# API Endpoint

## Humanize Text

### POST

```bash
/humanize
```

### Request Body

```json
{
  "text": "Your AI generated text here"
}
```

### Response

```json
{
  "humanized_text": "Humanized output text"
}
```

---

# Example Workflow

1. Start backend server
2. Start frontend server
3. Open frontend in browser
4. Paste AI-generated text
5. Click "Humanize Text"
6. Copy output

---

# Environment Variables

## Backend

```env
GROQ_API_KEY=your_key
```

or

```env
OPENAI_API_KEY=your_key
```

---

# Future Improvements

* AI detection score
* Multiple writing tones
* User authentication
* History storage
* Export feature
* Dark mode
* Chrome extension
* SaaS deployment

---

# Deployment

## Recommended Platforms

Frontend:

* Vercel

Backend:

* Render
* Railway

---

# Author

Ruturaj Deshmukh

---

# License

This project is for educational and personal use.
