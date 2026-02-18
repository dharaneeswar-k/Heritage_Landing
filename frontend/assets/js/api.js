const API_URL = 'http://localhost:5000/api';
class HeritageAPI {
    static async get(endpoint) {
        try {
            const response = await fetch(`${API_URL}${endpoint}`);
            if (!response.ok) {
                throw new Error(`API Error: ${response.statusText}`);
            }
            return await response.json();
        } catch (error) {
            console.error('Fetch error:', error);
            return null;
        }
    }
    static async getPlaces() {
        return await this.get('/public/places');
    }
    static async getPlaceById(id) {
        return await this.get(`/public/places/${id}`);
    }
    static async getFeaturedPlaces() {
        return await this.get('/public/places/featured');
    }
    static async getTrails() {
        return await this.get('/public/trails');
    }
    static async getTrailById(id) {
        return await this.get(`/public/trails/${id}`);
    }
    static async getEvents() {
        return await this.get('/public/events');
    }
    static async getEventById(id) {
        return await this.get(`/public/events/${id}`);
    }
    static async getSeasons() {
        return await this.get('/public/seasons');
    }
    static async getHotelsByPlace(placeId) {
        return await this.get(`/bookings/places/${placeId}`);
    }
    static async createBooking(bookingData) {
        try {
            const response = await fetch(`${API_URL}/bookings/book`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(bookingData)
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || 'Booking failed');
            return { success: true, data };
        } catch (error) {
            console.error('Error creating booking:', error);
            return { success: false, message: error.message };
        }
    }
}
