(function () {
    const cssLink = document.createElement('link');
    cssLink.rel = 'stylesheet';
    cssLink.href = 'assets/css/chatbot.css'; 
    document.head.appendChild(cssLink);
    const markedScript = document.createElement('script');
    markedScript.src = 'https://cdn.jsdelivr.net/npm/marked/marked.min.js';
    document.head.appendChild(markedScript);
    const chatHTML = `
        <div id="chatbot-tooltip" class="chatbot-tooltip">Hello!</div>
        <div id="chatbot-fab" class="chatbot-fab" title="Chat with Heritage AI">
            <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor">
                <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/>
            </svg>
        </div>
        <div id="chatbot-container" class="chatbot-container">
            <div class="chat-header">
                <h3>Heritage Assistant</h3>
                <div class="chat-header-actions">
                    <select id="chat-lang-select" class="lang-select" title="Speech Language">
                        <option value="en-US">English</option>
                        <option value="ta-IN">Tamil</option>
                        <option value="en-IN">Tanglish</option>
                    </select>
                    <button id="close-chat" class="close-chat">&times;</button>
                </div>
            </div>
            <div id="chat-messages" class="chat-messages">
                <div class="message bot">
                    Hello! I am your Heritage Assistant. Ask me anything about Tamil Nadu's history, culture, or places to visit!
                </div>
            </div>
            <div class="chat-input-area">
                 <button id="scan-btn" class="icon-btn" title="Scan Image">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                        <path d="M9 3L7.17 5H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2h-3.17L15 3H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/>
                        <path d="M12 17c1.65 0 3-1.35 3-3s-1.35-3-3-3-3 1.35-3 3 1.35 3 3 3z"/>
                    </svg>
                </button>
                <button id="mic-btn" class="icon-btn" title="Voice Input">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                        <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/>
                        <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/>
                    </svg>
                </button>
                <input type="text" id="chat-input" class="chat-input" placeholder="Type or speak..." />
                <button id="send-btn" class="icon-btn" title="Send">
                     <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                        <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                     </svg>
                </button>
            </div>
            <!-- Camera Modal -->
            <div id="camera-modal" class="camera-modal">
                <div class="camera-content">
                    <video id="camera-video" autoplay playsinline></video>
                    <canvas id="camera-canvas" style="display:none;"></canvas>
                    <div class="camera-controls">
                        <button id="capture-btn" class="camera-action-btn">Capture</button>
                        <button id="cancel-camera-btn" class="camera-action-btn cancel">Cancel</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    const chatWrapper = document.createElement('div');
    chatWrapper.innerHTML = chatHTML;
    document.body.appendChild(chatWrapper);
    const fab = document.getElementById('chatbot-fab');
    const container = document.getElementById('chatbot-container');
    const closeBtn = document.getElementById('close-chat');
    const sendBtn = document.getElementById('send-btn');
    const micBtn = document.getElementById('mic-btn');
    const scanBtn = document.getElementById('scan-btn');
    const input = document.getElementById('chat-input');
    const messages = document.getElementById('chat-messages');
    const langSelect = document.getElementById('chat-lang-select');
    const cameraModal = document.getElementById('camera-modal');
    const video = document.getElementById('camera-video');
    const canvas = document.getElementById('camera-canvas');
    const captureBtn = document.getElementById('capture-btn');
    const cancelCameraBtn = document.getElementById('cancel-camera-btn');
    let stream = null;
    function toggleChat() {
        container.classList.toggle('active');
        if (container.classList.contains('active')) {
            input.focus();
        }
    }
    fab.addEventListener('click', toggleChat);
    closeBtn.addEventListener('click', toggleChat);
    async function startCamera() {
        try {
            stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
            video.srcObject = stream;
            cameraModal.style.display = 'flex';
        } catch (err) {
            console.error("Error accessing camera:", err);
            alert("Could not access camera. Please allow permissions.");
        }
    }
    function stopCamera() {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            stream = null;
        }
        cameraModal.style.display = 'none';
        video.srcObject = null;
    }
    function captureImage() {
        const context = canvas.getContext('2d');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imageData = canvas.toDataURL('image/jpeg');
        stopCamera();
        sendImageMessage(imageData);
    }
    scanBtn.addEventListener('click', startCamera);
    captureBtn.addEventListener('click', captureImage);
    cancelCameraBtn.addEventListener('click', stopCamera);
    async function sendImageMessage(base64Image) {
        const loadingId = addMessage('Analyzing image...', 'bot', true);
        try {
            let apiUrl = '/api/chat/message';
            if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' || window.location.protocol === 'file:') {
                apiUrl = 'http://localhost:5000/api/chat/message';
            }
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: "Analyze this image", image: base64Image })
            });
            const data = await response.json();
            removeMessage(loadingId);
            const imgMsgDiv = document.createElement('div');
            imgMsgDiv.className = 'message user';
            const thumb = document.createElement('img');
            thumb.src = base64Image;
            thumb.style.maxWidth = '100px';
            thumb.style.borderRadius = '5px';
            imgMsgDiv.appendChild(thumb);
            messages.appendChild(imgMsgDiv);
            messages.scrollTop = messages.scrollHeight;
            if (data.reply) {
                addMessage(data.reply, 'bot');
                speak(data.reply);
            } else {
                addMessage('Sorry, I could not analyze the image.', 'bot');
            }
        } catch (error) {
            removeMessage(loadingId);
            addMessage('Error connecting to server. Please try again.', 'bot');
            console.error(error);
        }
    }
    async function sendMessage() {
        const text = input.value.trim();
        if (!text) return;
        addMessage(text, 'user');
        input.value = '';
        const loadingId = addMessage('Thinking...', 'bot', true);
        try {
            let apiUrl = '/api/chat/message';
            if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' || window.location.protocol === 'file:') {
                apiUrl = 'http://localhost:5000/api/chat/message';
            }
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: text }) 
            });
            const data = await response.json();
            removeMessage(loadingId);
            if (data.reply) {
                addMessage(data.reply, 'bot');
                speak(data.reply);
            } else {
                addMessage('Sorry, I encountered an error.', 'bot');
            }
        } catch (error) {
            removeMessage(loadingId);
            addMessage('Error connecting to server. Please try again.', 'bot');
            console.error(error);
        }
    }
    sendBtn.addEventListener('click', sendMessage);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
    function addMessage(text, sender, isLoading = false) {
        const div = document.createElement('div');
        div.className = `message ${sender}`;
        if (isLoading) {
            div.id = 'msg-loading';
            div.textContent = text;
        } else if (sender === 'bot' && typeof marked !== 'undefined') {
            div.innerHTML = marked.parse(text);
        } else {
            div.textContent = text;
        }
        messages.appendChild(div);
        messages.scrollTop = messages.scrollHeight;
        return div.id;
    }
    function removeMessage(id) {
        const el = document.getElementById(id);
        if (el) el.remove();
    }
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.lang = langSelect.value;
        langSelect.addEventListener('change', () => {
            recognition.lang = langSelect.value;
            input.placeholder = `Type or speak (${langSelect.options[langSelect.selectedIndex].text})...`;
        });
        recognition.onstart = () => {
            micBtn.classList.add('mic-active');
            input.placeholder = "Listening...";
        };
        recognition.onend = () => {
            micBtn.classList.remove('mic-active');
            input.placeholder = "Type or speak...";
        };
        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            input.value = transcript;
            input.focus();
        };
        micBtn.addEventListener('click', () => {
            recognition.start();
        });
    } else {
        micBtn.style.display = 'none';
    }
    function speak(text) {
        if (!('speechSynthesis' in window)) return;
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        let ttsLang = 'en-US';
        if (langSelect.value === 'ta-IN') ttsLang = 'ta-IN';
        if (langSelect.value === 'en-IN') ttsLang = 'en-IN'; 
        utterance.lang = ttsLang;
        const voices = window.speechSynthesis.getVoices();
        const preferredVoice = voices.find(v => v.lang === ttsLang);
        if (preferredVoice) utterance.voice = preferredVoice;
        window.speechSynthesis.speak(utterance);
    }
    const tooltip = document.getElementById('chatbot-tooltip');
    const attentionMessages = [
        "Vanakkam! 🙏",
        "Explore Heritage? 🏛️",
        "Chat with AI! 🤖",
        "Need Help? 💡"
    ];
    let attentionInterval;
    let msgIndex = 0;
    function showTooltip(text) {
        if (container.classList.contains('active')) return; 
        tooltip.textContent = text;
        tooltip.classList.add('show');
        fab.classList.add('attention');
        setTimeout(() => {
            tooltip.classList.remove('show');
            fab.classList.remove('attention'); 
        }, 4000);
    }
    function startAttentionLoop() {
        setTimeout(() => {
            attentionInterval = setInterval(() => {
                showTooltip(attentionMessages[msgIndex]);
                msgIndex = (msgIndex + 1) % attentionMessages.length;
            }, 10000);
            showTooltip(attentionMessages[0]);
            msgIndex = 1;
        }, 3000); 
    }
    startAttentionLoop();
    fab.addEventListener('mouseenter', () => {
        tooltip.classList.remove('show');
        fab.classList.remove('attention');
    });
    fab.addEventListener('click', () => {
        tooltip.classList.remove('show');
        fab.classList.remove('attention');
        clearInterval(attentionInterval);
    });
})();
