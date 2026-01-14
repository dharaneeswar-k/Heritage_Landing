# Heritage of Tamil Nadu - Setup & Run Guide

This guide provides step-by-step instructions to set up the Heritage of Tamil Nadu full-stack application on your local machine.

## Prerequisites

Before starting, ensure you have the following installed:
1.  **Node.js**: Download and install from [nodejs.org](https://nodejs.org/) (LTS version recommended).
    *   Verify installation: `node -v` and `npm -v`.
2.  **Git**: Download from [git-scm.com](https://git-scm.com/).
3.  **MongoDB**: You have two options:
    *   **Local**: Install MongoDB Community Server.
    *   **Atlas (Cloud)**: Create a free account at [mongodb.com/atlas](https://www.mongodb.com/atlas).

---

## Step 1: Clone the Repository

Open your terminal (PowerShell, Command Prompt, or VS Code Terminal) and run:

```bash
git clone <your-repo-url>
cd Heritage_Landing
```

---

## Step 2: Backend Setup

The backend handles the API, Database connection, and the AI Chatbot.

1.  **Navigate to the backend folder**:
    ```bash
    cd backend
    ```

2.  **Install Dependencies**:
    ```bash
    npm install
    ```

3.  **Configure Environment Variables**:
    *   Create a file named `.env` in the `backend` folder.
    *   Paste the following content into it:

    ```ini
    NODE_ENV=development
    PORT=5000
    
    # MongoDB Connection String (Replace with your own if needed)
    MONGO_URI=mongodb+srv://dharaneeswar07_db_user:U7wxuMNU03YB4nqI@cluster0.nc8ap6w.mongodb.net/heritage_tn?retryWrites=true&w=majority&appName=Cluster0
    
    # Security Key (You can change this)
    JWT_SECRET=heritage_secret_key_secure_123
    
    # Gemini AI API Key (Required for Chatbot)
    # Get one here: https://aistudio.google.com/app/apikey
    GEMINI_API_KEY=AIzaSyCCsV35QU0hCQI9OTMr6Sy86l6N_kH8JDg
    ```

4.  **Start the Server**:
    ```bash
    npm run dev
    ```
    *   You should see: `Server running in development mode on port 5000`.
    *   Keep this terminal window **OPEN**.

---

## Step 3: Frontend Setup

The frontend is a static HTML/CSS/JS site, so it's very easy to run.

1.  **Open a New Terminal** (Do not close the backend one).
2.  **Navigate to the project root**:
    ```bash
    cd Heritage_Landing
    ```
3.  **Run the Website**:
    *   **Option A (VS Code Live Server - Recommended)**:
        *   Install the "Live Server" extension in VS Code.
        *   Right-click `frontend/index.html` and select "Open with Live Server".
    *   **Option B (Direct Open)**:
        *   Simply double-click `frontend/index.html` in your file explorer.
        *   *Note*: Some features like the Map might behave differently depending on browser security settings when opened directly as a file.

---

## Step 4: Verify Features

1.  **Homepage**: Check if the hero slider is working.
2.  **Interactive Map**: Go to the "Map" page. Verify the map loads and you can see pins for Heritage sites.
3.  **Chatbot**:
    *   Look for the floating icon in the bottom-right.
    *   Click it and say "Vanakkam" or ask "Tell me about Thanjavur".
    *   Ensure it replies in the correct language.

---

## Troubleshooting

-   **Chatbot not working?**
    *   Check the backend terminal for errors.
    *   Ensure `GEMINI_API_KEY` is correct in `.env`.
    *   Ensure the backend is running on port 5000 (`http://localhost:5000`).

-   **Database Error?**
    *   Ensure your internet is active (if using the Cloud MongoDB URI provided).
    *   If using local MongoDB, update `MONGO_URI` to `mongodb://localhost:27017/heritage_tn`.
