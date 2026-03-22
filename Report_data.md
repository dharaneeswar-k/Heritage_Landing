# Project Report: Heritage of Tamil Nadu (Heritage Landing)

## 1. Overview
The **Heritage of Tamil Nadu** platform is a full-stack web application designed to showcase the rich cultural heritage, history, and tourism of Tamil Nadu. It provides users with interactive maps, event management, booking systems, and a multi-lingual AI chatbot.

---

## 2. Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Object Data Modeling via Mongoose)
- **Authentication**: JSON Web Tokens (JWT) & bcryptjs
- **Environment Management**: dotenv
- **Validation**: express-validator
- **Cross-Origin Resource Sharing**: CORS

### Frontend
- **Structure**: Semantic HTML5
- **Styling**: Vanilla CSS3
- **Logic**: Vanilla JavaScript (ES6+)
- **Integration**: 
  - Google Maps API (for interactive heritage mapping)
  - FontAwesome (for iconography)
- **Development Tool**: VS Code Live Server

### AI Layer
- **Model**: Google Gemini AI (Gemini Flash)
- **Library**: `@google/generative-ai`
- **Capabilities**: 
  - Natural Language Processing (Multi-lingual: English, Tamil, Tanglish)
  - Image Analysis (Multi-modal support)

---

## 3. System Architecture

The project follows a **Client-Server Architecture** with a clear separation between the static frontend and the RESTful backend API.

### A. Backend Layers
1. **API Layer (Routes)**:
   - `auth.js`: Handles user registration and login.
   - `public.js`: Publicly accessible endpoints for fetching heritage places, featured items, and events.
   - `chat.js`: Specialized AI endpoint for the chatbot.
   - `hcms.js`: Heritage Content Management System for admin CRUD operations.
   - `bookingRoutes.js`: Manages hotel and tourism bookings.
2. **Middleware Layer**:
   - `auth.js`: Custom JWT validation to protect administrative and booking routes.
3. **Data Layer (Models)**:
   - `User.js`: Admin/User credentials and roles.
   - `HeritagePlace.js`: Details about temples, historical sites, and monuments.
   - `Event.js`: Cultural festivals and events.
   - `Trail.js`: Curated tourism paths connecting multiple heritage sites.
   - `Booking.js`: Customer reservation records.

### B. Frontend Layers
1. **Public Interface**: `index.html`, `places.html`, `trails.html`, `events.html` for general visitors.
2. **Interactive Elements**: `map.html` using Leaflet or Google Maps for spatial visualization.
3. **AI Chatbot Widget**: A floating UI component (`chatbot.js`) available across all pages.
4. **Admin Dashboard (HCMS)**: Located in the `/hcms` directory, providing interfaces for managing the platform's content.

---

## 4. AI Layer Implementation

The AI integration is a core feature of the platform, powered by **Google Gemini**.

- **Heritage Bot**: An expert AI assistant trained via system instructions to provide information exclusively about Tamil Nadu heritage.
- **Language Intelligence**:
  - Automatically detects and responds in **Tamil** (Script), **Tanglish** (Romanized Tamil), or **English**.
- **Visual Intelligence**: Users can upload images (e.g., a temple gopuram) and the AI analyzes the visual content to provide context.
- **Error Resilience**: Implements a failover mechanism using multiple API keys to ensure high availability.

---

## 5. Key Workflows / Flow of Data

1. **Discovery Flow**:
   - User opens `index.html` → Frontend fetches featured places from `/api/public/places/featured` → Renders dynamical cards.
2. **AI Assistance Flow**:
   - User types in chatbot → `chatbot.js` captures input → POST to `/api/chat/message` → Backend queries Gemini AI → Returns context-aware response.
3. **Booking Flow**:
   - User selects a hotel/event → Fills `plan-visit.html` → Backend validates data → Saves to `Booking` collection in MongoDB.
4. **Management Flow (HCMS)**:
   - Admin logs in → Token stored in `localStorage` → Admin updates a place → Request sent to `/api/hcms/places` with JWT → Database updated.

---

## 6. Execution & Deployment
- **Backend Start**: `npm run dev` (starts on port 5000).
- **Frontend Start**: Served via any static server (Live Server recommended on port 5500).
- **Configuration**: Environment variables (`.env`) manage sensitive keys for MongoDB and Gemini AI.

---
*Prepared by Antigravity AI for the Heritage Landing Project.*
