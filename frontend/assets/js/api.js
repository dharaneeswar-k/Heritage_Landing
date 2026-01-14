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
    static async getFeaturedPlaces() {
        return await this.get('/public/places/featured');
    }
    static async getTrails() {
        return await this.get('/public/trails');
    }
    static async getEvents() {
        return await this.get('/public/events');
    }
    static async getSeasons() {
        return await this.get('/public/seasons');
    }
}
