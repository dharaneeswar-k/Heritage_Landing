echo "==================================================="
echo "     HERITAGE LANDING - SYSTEM AUTOMATION (Mac)"
echo "==================================================="
echo ""
echo "[INFO] Checking prerequisites..."
if ! command -v node &> /dev/null; then
    echo "[ERROR] Node.js is NOT installed."
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
else
    echo "[OK] Node.js is installed."
fi
if ! command -v npm &> /dev/null; then
    echo "[ERROR] NPM is NOT installed."
    exit 1
else
    echo "[OK] NPM is installed."
fi
if ! command -v git &> /dev/null; then
    echo "[WARN] Git is not installed."
else
    echo "[OK] Git is installed."
fi
echo ""
echo "==================================================="
echo "[INFO] System checks passed. Starting setup..."
echo "==================================================="
echo ""
echo "[INFO] Setting up Backend..."
cd backend || exit
if [ ! -f "package.json" ]; then
    echo "[ERROR] package.json not found in backend directory!"
    exit 1
fi
echo "[INFO] Installing backend dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo "[ERROR] Failed to install backend dependencies."
    exit 1
fi
if [ ! -f ".env" ]; then
    echo "[WARN] .env file not found. Creating default configuration..."
    cat <<EOF > .env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb+srv://dharaneeswar07_db_user:U7wxuMNU03YB4nqI@cluster0.nc8ap6w.mongodb.net/heritage_tn?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=heritage_secret_key_secure_123
GEMINI_API_KEY=AIzaSyDpbBe696nnHXyofeZXD_ztCEQIfI19EGk
GEMINI_API_KEY_ALT=AIzaSyBa-RbTfrEsTxHfBE4TsvIgLnTPkyyjnno
EOF
    echo "[OK] Default .env file created."
else
    echo "[OK] .env file exists."
fi
echo ""
echo "==================================================="
echo "[INFO] Starting Application..."
echo "==================================================="
echo ""
BACKEND_DIR=$(pwd)
cd ../frontend || exit
FRONTEND_DIR=$(pwd)
echo "[INFO] Launching Backend Server..."
osascript -e "tell application \"Terminal\" to do script \"cd '$BACKEND_DIR' && npm run dev\""
echo "[INFO] Launching Frontend..."
osascript -e "tell application \"Terminal\" to do script \"cd '$FRONTEND_DIR' && npx http-server -p 8080 -o\""
echo ""
echo "==================================================="
echo "[SUCCESS] System is running!"
echo "Backend and Frontend launched in new Terminal windows."
echo ""
