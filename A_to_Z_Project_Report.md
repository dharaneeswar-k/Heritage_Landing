# A to Z Comprehensive Project Report: Heritage of Tamil Nadu (Heritage Landing)

## 1. Project Overview
The **Heritage of Tamil Nadu** platform is a comprehensive full-stack web application designed to promote and manage tourism, history, and the rich cultural heritage of Tamil Nadu. It offers users a seamless way to explore historical sites, trails, and events, make bookings, and interact with a multi-lingual AI-powered chatbot. It also includes a fully functional Heritage Content Management System (HCMS) for administrators to manage platform data dynamically.

---

## 2. Tech Stack Used (Detailed)

### Backend (Server & API Layer)
- **Runtime Environment**: Node.js
- **Web Framework**: Express.js
- **Database**: MongoDB (NoSQL database for flexible schema management)
- **ODM (Object Data Modeling)**: Mongoose (Provides schema validation and easy querying)
- **Security & Authentication**: 
  - `bcryptjs`: For hashing admin/user passwords securely.
  - `jsonwebtoken` (JWT): For stateless, secure API authentication.
- **Data Validation**: `express-validator` (Ensures incoming API payloads meet required formats).
- **Environment Management**: `dotenv` (Manages sensitive keys like connection strings and API keys).
- **Cross-Origin Resource Sharing**: `cors` middleware configured to allow requests from specific frontend origins (`localhost:5500`, `localhost:3000`).

### Frontend (Client Layer)
- **Structure**: Semantic HTML5 (Multiple specialized pages for different content types).
- **Styling**: Vanilla CSS3 (Custom styles mapped in the `/assets/css/` directory).
- **Logic & Interactivity**: Vanilla JavaScript (ES6+), avoiding heavy frontend frameworks for lightweight, fast rendering.
- **Key Client-Side Scripts**: 
  - `api.js`: Centralized fetch logic for connecting to backend endpoints.
  - `chatbot.js`: Floating UI component that interacts with the AI.
  - `map_logic.js` & `map_data.js`: Handles spatial/map representations for heritage sites.
  - `main.js`: Core frontend utilities.

### Third-Party API Integrations
- **AI Chatbot API**: Google Gemini API (`@google/generative-ai` Node.js SDK).
  - **Model Used**: `gemini-3-flash-preview` (Configured for high performance and multi-modal capabilities).
  - **Failover Mechanism**: Uses primary (`GEMINI_API_KEY`) and fallback (`GEMINI_API_KEY_ALT`) keys to ensure high availability.
  - **Capabilities**: Text generation, image analysis (base64 inlineData), and structured language responses.
- **Mapping APIs**: Leaflet.js (`L.map`) paired with OpenStreetMap tiles. Additionally provides external routing via the Google Maps Directions API (`https://www.google.com/maps/dir/?api=1`).

---

## 3. System Architecture

The application adopts a decoupled **Client-Server Architecture**, physically separating the static visual frontend from the business logic backend.

### The Backend Structure
- **`/config/`**: Contains `db.js` which houses the MongoDB connection logic.
- **`/models/`**: The Data Layer containing Mongoose schemas:
  - `User.js`: Schema for administrators and regular users.
  - `HeritagePlace.js`: Schema representing monuments, temples, and historical locations.
  - `Event.js`: Schema for local festivals and cultural events.
  - `Hotel.js`: Schema for accommodations near heritage sites.
  - `Trail.js`: Schema for curated tourism paths connecting multiple sites.
  - `Season.js`: Defines best times to visit specific locations.
  - `Booking.js`: Logs user reservations for hotels and tours.
- **`/routes/`**: The API Layer routing requests to the appropriate logic.
  - Exposes endpoints prefixed with `/api/`.
- **`server.js`**: The main entry point that configures middleware, defines CORS, connects to the database, and mounts all routes.

### The Frontend Structure
- **Public Interface**: Core pages like `index.html`, `places.html`, `events.html`, `hotels.html`, `trails.html`, and `map.html` reside in the root `frontend` folder.
- **Assets (`/assets/`)**: Contains subdirectories for `css`, `images`, and `js`.
- **HCMS (Admin Dashboard)**: Located in the `/hcms/` subdirectory. Includes `login.html`, `dashboard.html`, and specific management pages (`manage-places.html`, `manage-bookings.html`, etc.).

---

## 4. How the Modules Work

### A. Authentication Module (`/api/auth`)
- Responsible for secure access. It validates user credentials against the `User` DB collection. Upon success, it issues a JWT. This token is stored in the frontend's `localStorage` and attached to subsequent protected requests.

### B. Public Data Module (`/api/public`)
- Handles unauthenticated GET requests. 
- Serves data for the public frontend, such as fetching all heritage places, filtering by category, or retrieving active trails and upcoming events to populate the UI.

### C. Booking Module (`/api/bookings`)
- Manages the consumer reservation process. 
- A user submits a booking form on the frontend, which sends a POST request to this module. The backend validates the data, checks availability, and creates a document in the `Bookings` collection.

### D. AI Chatbot Module (`/api/chat`)
- The `chat.js` route handles secure backend interaction with the Google Gemini API, acting as a proxy so that private API keys are never exposed to the frontend.
- **Configuration**: Sets inference parameters like `temperature: 0.7` for balanced, creative, yet accurate responses.
- **Strict System Context**: The chatbot is initialized with a powerful system instruction dictating that it acts as "Heritage Bot" and must dynamically respond in Pure Tamil, Tanglish, or English based on the user's input script. Unrelated topics are safely redirected.
- **Multi-modal Workflow**: 
  1. Frontend `chatbot.js` captures user text and/or Base64-encoded image uploads.
  2. Data is POSTed as JSON to `/api/chat/message`.
  3. Backend formats this into `contentParts` (treating images as `inlineData` with MIME type `image/jpeg`).
  4. Calls `model.generateContent()` via the API SDK.
  5. The AI processes the combined image/text context and returns a relevant response back to the user interface.

### E. HCMS (Heritage Content Management System) Module (`/api/hcms` & `/frontend/hcms`)
- **Backend (`hcms.js`)**: Protected routes requiring JWT verify middleware. Allows full CRUD (Create, Read, Update, Delete) operations on places, events, trails, seasons, and hotels.
- **Frontend (`/hcms/`)**: A suite of HTML pages that restricted users utilize to add new heritage sites or approve bookings. Scripts here make authenticated `fetch` calls to the `/api/hcms` backend.

---

## 5. End-to-End Data Flow

1. **Browsing Data (Read Flow)**
   - **User** opens `places.html`.
   - `api.js` (Frontend) triggers a `fetch()` request to `http://localhost:5000/api/public/places`.
   - Node.js backend intercepts via `server.js` and routes to `public.js`.
   - `public.js` queries MongoDB using the `HeritagePlace` Mongoose model.
   - MongoDB returns an array of JSON objects.
   - Backend responds to the client with JSON.
   - Frontend JavaScript parses the JSON and dynamically manipulates the DOM to render "Place Cards".

2. **Management Data (Write Flow)**
   - **Admin** logs into the HCMS (`login.html`) -> Receives JWT.
   - Admin navigates to `manage-places.html` and fills out a "Add New Place" form, including uploading related images.
   - The form submits a POST request to `/api/hcms/places` with the JWT in the `Authorization: Bearer <token>` header.
   - The backend auth middleware verifies the JWT.
   - The route logic validates the incoming payload, instantiates a new `HeritagePlace` model, and calls `.save()`.
   - Data is permanently committed to MongoDB. A success code (201) is returned to the frontend, which alerts the admin.

3. **Conversational AI Flow**
   - **User** asks, "What is the history of Brihadeeswara Temple?" in the chatbot widget.
   - Frontend sends the string to `/api/chat/message`.
   - Backend injects system context: *"You are an expert on TN Heritage..."* and forwards the payload to Google's Gemini API servers over the internet.
   - Google processes the NLP request and streams/returns the evaluated response back to the Express server.
   - Express forwards the message payload to the User's browser window to be displayed in the chat bubble.

---

*Report dynamically generated on traversing the `Heritage_Landing` codebase.*
