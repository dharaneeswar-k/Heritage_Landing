document.addEventListener('DOMContentLoaded', () => {
    const map = L.map('map').setView([11.1271, 78.6569], 7);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    heritageLocations.forEach(loc => {
        const marker = L.marker([loc.lat, loc.lng]).addTo(map);
        const popupContent = `
            <div class="popup-content-inner">
                <img src="${loc.img}" alt="${loc.name}" class="popup-img">
                <div class="popup-info">
                    <div class="popup-title">${loc.name}</div>
                    <div class="popup-desc">${loc.desc}</div>
                    <a href="https://www.google.com/maps/dir/?api=1&destination=${loc.lat},${loc.lng}" target="_blank" class="popup-btn">
                        Get Directions 📍
                    </a>
                </div>
            </div>
        `;
        marker.bindPopup(popupContent, {
            maxWidth: 280,
            className: 'heritage-popup'
        });
    });
});
