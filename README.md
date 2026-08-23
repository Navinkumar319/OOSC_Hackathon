# NOVA — AI for Public Good

> **"Intelligence that reaches everyone. AI for people. Impact for communities."**

NOVA is a production-grade, context-aware decision-support platform designed to connect underserved communities in India (farmers, fishermen, artisans, street vendors, rural students, persons with disabilities, and citizens needing public services) with actionable insights. 

NOVA converts complex weather forecasts, mandi prices, and crop imagery anomalies into localized, regional language (Tamil/English) guidelines, bridging the gap between advanced AI capabilities and rural accessibility.

---

## 1. Project Features

- **Crop Vision Diagnostics**: High-resolution crop disease identification (e.g. blights) utilizing the Qwen 2.5 Vision model on Groq, returning dynamic advice and remedies.
- **Multilingual Support**: Toggle interface and AI output dynamically between English and Tamil (தமிழ்).
- **Native Browser Text-to-Speech (TTS)**: Clean, natural-speed speech synthesis reading AI recommendations.
- **Personalized Weather Advisories**: Targeted weather warning systems and advisories customized for the user's specific community (artisan, student, farmer, etc.).
- **Cascading User Deletion**: Seamless data-safe user profile removals with full dependency sweeps.
- **Stunning UI Animations**: Floating layout elements, staggered entries, and custom SVG line data flow signals between community nodes on the homepage.

---

## 2. Tech Stack

- **Frontend:** React 19, Vite, TypeScript, Tailwind CSS v4, Framer Motion, React Router, Recharts, Axios, Lucide React.
- **Backend:** Java 21, Spring Boot 3.3.2, Spring Security (Stateless JWT, BCrypt), Spring Data JPA, Hibernate, MySQL 8.
- **AI Orchestration:** Dynamic provider abstraction supporting the Groq API (Qwen 3.6 Vision model) and a context-aware mock provider for keyless local demonstrations.

---

## 3. Database Schema

NOVA uses MySQL with relational tables mapped via JPA:
- **`users`**: System login and preferences (Preferred language, community sector).
- **`community_profiles`**: Sector-specific demographics (crops, business categories, accessibility requirements).
- **`ai_conversations` & `ai_messages`**: Dialogue history between the user and assistant.
- **`ai_recommendations`**: Long-term decision support alerts displayed on user dashboards.
- **`crop_analyses`**: Fungal blight or viral leaf diagnostic vision logs.
- **`weather_insights`**: Rain probabilities and agricultural threat advisories.
- **`market_insights`**: Mandi price comparisons and sales recommendations.
- **`schemes` & `scheme_matches`**: Structured public benefit matching index.
- **`impact_metrics`**: Aggregated numbers for the public good dashboard.

---

## 4. How to Run Locally (Step-by-Step)

### Option A: Complete Docker Deployment (Recommended)

You can start the frontend, backend, and MySQL database simultaneously with a single command:

1. **Clone & Open**: Navigate to the root folder of the project.
2. **Launch Docker**: Run the following command in your terminal:
   ```bash
   docker compose up --build
   ```
3. **Access App**:
   - **React Client:** accessible at `http://localhost:3000`
   - **Spring Boot API:** accessible at `http://localhost:8080`
   - **Swagger Documentation:** accessible at `http://localhost:8080/swagger-ui/index.html`

---

### Option B: Step-by-Step Local Development Setup (Manual)

#### 1. Prerequisites
- **Java Development Kit (JDK) 21** installed.
- **Node.js v20 or higher** installed.
- **MySQL 8 Server** running locally on port `3306`.

#### 2. MySQL Database Initialization
1. Start your local MySQL server.
2. Create a new schema named `nova_db`:
   ```sql
   CREATE DATABASE nova_db;
   ```
3. By default, the backend expects the MySQL username to be `root` and password to be empty (`""`). If your credentials differ, set them in your terminal environment before starting the backend:
   ```bash
   # Windows PowerShell:
   $env:DATABASE_USERNAME="your_username"
   $env:DATABASE_PASSWORD="your_password"
   
   # Linux/macOS:
   export DATABASE_USERNAME="your_username"
   export DATABASE_PASSWORD="your_password"
   ```

#### 3. Backend Setup
1. Navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. **Groq API Key (Optional but Recommended for Vision AI)**:
   To run the crop diagnostics vision model, obtain a Groq API key and export it to your environment:
   ```bash
   # Windows PowerShell:
   $env:GROQ_API_KEY="gsk_your_key_here"
   
   # Linux/macOS:
   export GROQ_API_KEY="gsk_your_key_here"
   ```
   *Note: If the key is not provided, the backend will automatically and gracefully fall back to mock diagnostics so you can still test the flow.*
3. Run the Spring Boot application using the Maven wrapper:
   ```bash
   # On Windows:
   .\mvnw.cmd spring-boot:run
   
   # On Linux/macOS:
   ./mvnw spring-boot:run
   ```
   *Note: On startup, the `DatabaseSeeder` will automatically create the database schema tables, seed default demo users, and populate the public schemes dataset.*
4. Verify the backend is up by opening the Swagger UI: `http://localhost:8080/swagger-ui/index.html`

#### 4. Frontend Setup
1. Navigate to the `frontend/` directory:
   ```bash
   cd ../frontend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Run the Vite development server:
   ```bash
   npm run dev
   ```
4. Verify the frontend is running by visiting: `http://localhost:5173`

---

## 5. Seed Credentials for Hackathon Demo

All accounts share the default password: **`password123`**

- **System Administrator:** `admin@nova.demo`
- **Farmer:** `farmer@nova.demo`
- **Artisan:** `artisan@nova.demo`
- **Rural Student:** `student@nova.demo`
- **Fisherman:** `fisherman@nova.demo`

*Note: Logging in with an Administrator profile will redirect you directly to the Admin Command Dashboard. Logging in with a standard community user will direct you to their respective dashboard.*

---

## 6. Interactive 90-Second Walkthrough

Click the **Start Demo** / **Interactive Demo** button in the TopBar or navigate to `/demo` to run the step-by-step wizard. The wizard guides users through:
1. Registering/choosing a Farmer sector.
2. Toggling the interface to Tamil (தமிழ்).
3. Selecting Tomato as the crop of interest.
4. Reviewing early blight vision analyses, mandi prices, and scholarship/support matches.
5. Reviewing the updated counters on the **Social Impact** dashboard.
