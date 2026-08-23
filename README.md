# NOVA — AI for Public Good

NOVA is an AI-powered platform designed to help underserved communities in India access useful information, make better decisions, improve livelihoods, and access essential services.

## 🎯 Problem NOVA Solves

Underserved communities often face:

- Limited access to expert advice
- Lack of timely and reliable information
- Language barriers
- Limited digital literacy
- Difficulty finding government schemes
- Difficulty understanding weather information
- Limited market access
- Lack of personalized education
- Accessibility challenges for persons with disabilities
- Limited connectivity in some areas

NOVA uses AI to make useful information easier to access and understand.

---

## 💡 NOVA's Solution

NOVA provides a personalized AI assistant based on the user's community, language, location, and needs.

Instead of providing the same response to everyone, NOVA understands the user's context and provides relevant guidance.

## Features

- 🤖 AI Assistant powered by Gemini
- 🌦️ Weather Intelligence
- 🌾 Farmer Crop AI
- 🎣 Fisherman Assistance
- 🧵 Artisan Product Assistance
- 🛒 Street Vendor Business Support
- 🎓 Rural Student AI Tutor
- ♿ Accessibility Assistance
- 👤 Government Scheme Discovery
- 🌍 Climate Risk Assistance
- 🛡️ Admin Dashboard
- 🌐 English and Tamil support

## Tech Stack

### Frontend
- React
- Vite
- TypeScript
- Tailwind CSS
- Framer Motion
- Axios
- React Router

### Backend
- Java 21
- Spring Boot
- Spring Security
- JWT
- JPA / Hibernate

### Database
- MySQL 8

### APIs
- Google Gemini API
- Weather API

---

# 🚀 How to Run Locally

## 1. Requirements

Install:

- Node.js
- Java 21
- Maven
- MySQL 8

Check installation:

```bash
node --version
java --version
mvn --version
```

## 2. Database Setup

1. Start your local MySQL server.
2. Create a database named `nova_db`:
   ```sql
   CREATE DATABASE nova_db;
   ```

## 3. Backend Run

1. Navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. (Optional) Set your Groq API Key if using crop vision AI:
   ```bash
   # Windows:
   $env:GROQ_API_KEY="your_key"
   # Linux/macOS:
   export GROQ_API_KEY="your_key"
   ```
3. Start the Spring Boot application:
   ```bash
   # Windows:
   .\mvnw.cmd spring-boot:run
   # Linux/macOS:
   ./mvnw spring-boot:run
   ```

## 4. Frontend Run

1. Navigate to the `frontend/` directory:
   ```bash
   cd ../frontend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open the application in your browser at `http://localhost:5173`.

---

## 🔑 Demo Credentials

All accounts share the default password: **`password123`**

- **System Administrator:** `admin@nova.demo`
- **Farmer:** `farmer@nova.demo`
- **Artisan:** `artisan@nova.demo`
- **Rural Student:** `student@nova.demo`
- **Fisherman:** `fisherman@nova.demo`