# NOVA — AI for Public Good

> **"Intelligence that reaches everyone. AI for people. Impact for communities."**

NOVA is a production-style, context-aware decision-support platform designed to connect underserved communities in India (farmers, fishermen, artisans, street vendors, rural students, persons with disabilities, and citizens needing public services) with actionable insights. 

NOVA converts complex weather forecasts, mandi prices, and crop imagery anomalies into localized, regional language (Tamil/English) guidelines, bridging the gap between advanced AI capabilities and rural accessibility.

---

## 1. Project Overview & Problem Statement

### The Challenge
Underserved communities in India often lack access to critical, time-sensitive information due to:
- **Language Barriers:** Most modern AI tools operate predominantly in English.
- **Complexity:** Raw data (weather models, market graphs, legal notifications) is difficult to interpret.
- **Limited Connectivity:** Unstable rural networks prevent heavy client-side applications.
- **Affordability:** Proprietary models and subscriptions are out of reach.

### The NOVA Solution
NOVA provides an end-to-end connected platform that gathers data, executes targeted local prompts using model abstractions, and converts outputs into a mobile-first PWA dashboard that offers voice navigation and text simplification.

---

## 2. Architecture & Tech Stack

```
   USER (Web/Mobile Browser)
             │
             ▼
      React Frontend (Vite, TS, Tailwind CSS v4, Framer Motion)
             │
             ▼ (JWT Auth & REST APIs)
     Spring Boot 3.3.2 Backend (Java 21, Security, Hibernate)
      ┌──────┼───────┬──────────────┐
      ▼      ▼       ▼              ▼
    MySQL 8  JPA   Storage  AI Layer Abstraction (Gemini/OpenAI/Mock)
```

- **Frontend:** React 19, Vite, TypeScript, Tailwind CSS v4, Framer Motion, React Router, Recharts, Axios, Lucide React.
- **Backend:** Java 21, Spring Boot 3.3.2, Spring Security (Stateless JWT, BCrypt), Spring Data JPA, Hibernate, MySQL 8.
- **AI Orchestration:** Dynamic provider abstraction supporting Gemini, OpenAI, and a context-aware mock provider for keyless local demonstrations.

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

## 4. API Endpoints (Swagger docs: http://localhost:8080/swagger-ui/index.html)

Grouped APIs:
- **Authentication (`/api/auth/**`)**: `/signup`, `/login`, `/reset-password`, `/profile`
- **User Settings (`/api/user/**`)**: `/profile-details`, `/profile-update`
- **AI Engine (`/api/ai/**`)**: `/chat`
- **Farmer Module (`/api/crops/**`)**: `/analyze`, `/history`
- **Marine Module (`/api/marine/**`)**: `/conditions`, `/insight`
- **Artisan Module (`/api/artisan/**`)**: `/product-analyze`
- **Vendor Module (`/api/vendor/**`)**: `/demand`
- **Student Module (`/api/education/**`)**: `/explain`, `/practice`, `/evaluate`
- **Accessibility (`/api/accessibility/**`)**: `/simplify`
- **Climate warnings (`/api/climate/**`)**: `/risk`, `/prepare`
- **Voice Synthesis (`/api/voice/**`)**: `/transcribe`, `/synthesize`
- **Impact (`/api/impact/**`)**: `/stats`
- **Admin Dashboard (`/api/admin/**`)**: `/dashboard`, `/users`, `/logs`, `/schemes`

---

## 5. Getting Started (Installation & Running Locally)

### Prerequisites
- Docker & Docker Compose
- Java JDK 21 (optional, if running outside Docker)
- Node.js v20+ (optional, if running outside Docker)

### Option A: Complete Docker Deployment (Recommended)
You can start the frontend, backend, and MySQL database simultaneously with a single command:
```bash
docker compose up --build
```
- **React Client:** accessible at `http://localhost:3000`
- **Spring Boot API:** accessible at `http://localhost:8080`
- **Swagger Documentation:** accessible at `http://localhost:8080/swagger-ui/index.html`

### Option B: Local Development Run

1. **MySQL Setup:**
   Create a database called `nova_db`. Ensure it is running on port 3306.

2. **Backend Setup:**
   Navigate to the `backend/` directory and run:
   ```bash
   # On Windows powershell:
   .\mvnw.cmd spring-boot:run
   ```
   *Note: On startup, the `DatabaseSeeder` will automatically create the schema tables, default users, and populate the schemes dataset.*

3. **Frontend Setup:**
   Navigate to the `frontend/` directory, install dependencies, and run Vite:
   ```bash
   npm install
   npm run dev
   ```
   *The React client will spin up at `http://localhost:5173`.*

---

## 6. Seed Credentials for Hackathon Demo

All accounts share the default password: **`password123`**

- **Administrator:** `admin@nova.demo`
- **Farmer:** `farmer@nova.demo`
- **Artisan:** `artisan@nova.demo`
- **Rural Student:** `student@nova.demo`
- **Fisherman:** `fisherman@nova.demo`

---

## 7. Interactive 90-Second Walkthrough

Click the **Interactive Demo** button in the TopBar or navigate to `/demo` to run the step-by-step judge's wizard. The wizard guides users through:
1. Registering/choosing a Farmer sector.
2. Toggling the interface to Tamil (தமிழ்).
3. Selecting Tomato as the crop of interest.
4. Reviewing early blight vision analyses, mandi prices, and scholarship/support matches.
5. Reviewing the updated counters on the **Social Impact** dashboard.
