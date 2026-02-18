class HCMS {
    static getToken() {
        return localStorage.getItem('token');
    }
    static logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        window.location.href = 'login.html';
    }
    static checkAuth() {
        const token = this.getToken();
        return !!token;
    }
    static async login(username, password) {
        try {
            const response = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });
            const data = await response.json();
            if (response.ok) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('role', data.role);
                return { success: true };
            } else {
                return { success: false, msg: data.msg || 'Login failed' };
            }
        } catch (err) {
            console.error(err);
            return { success: false, msg: 'Server error' };
        }
    }
    static async getProtected(endpoint) {
        const token = this.getToken();
        if (!token) return null;
        try {
            const response = await fetch(`http://localhost:5000/api/hcms${endpoint}`, {
                headers: { 'x-auth-token': token }
            });
            return await response.json();
        } catch (err) {
            console.error(err);
            return null;
        }
    }
    static async createPlace(placeData) {
        return this.postData('/places', placeData);
    }
    static async updatePlace(id, placeData) {
        return this.putData(`/places/${id}`, placeData);
    }
    static async deletePlace(id) {
        return this.deleteData(`/places/${id}`);
    }
    static async createEvent(eventData) {
        return this.postData('/events', eventData);
    }
    static async updateEvent(id, eventData) {
        return this.putData(`/events/${id}`, eventData);
    }
    static async deleteEvent(id) {
        return this.deleteData(`/events/${id}`);
    }
    static async createTrail(trailData) {
        return this.postData('/trails', trailData);
    }
    static async updateTrail(id, trailData) {
        return this.putData(`/trails/${id}`, trailData);
    }
    static async deleteTrail(id) {
        return this.deleteData(`/trails/${id}`);
    }
    static async createSeason(seasonData) {
        return this.postData('/seasons', seasonData);
    }
    static async updateSeason(id, seasonData) {
        return this.putData(`/seasons/${id}`, seasonData);
    }
    static async deleteSeason(id) {
        return this.deleteData(`/seasons/${id}`);
    }
    static async postData(endpoint, data) {
        const token = this.getToken();
        try {
            const response = await fetch(`http://localhost:5000/api/hcms${endpoint}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': token
                },
                body: JSON.stringify(data)
            });
            return await response.json();
        } catch (err) {
            console.error(err);
            return null;
        }
    }
    static async putData(endpoint, data) {
        const token = this.getToken();
        try {
            const response = await fetch(`http://localhost:5000/api/hcms${endpoint}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': token
                },
                body: JSON.stringify(data)
            });
            return await response.json();
        } catch (err) {
            console.error(err);
            return null;
        }
    }
    static async deleteData(endpoint) {
        const token = this.getToken();
        try {
            await fetch(`http://localhost:5000/api/hcms${endpoint}`, {
                method: 'DELETE',
                headers: { 'x-auth-token': token }
            });
            return true;
        } catch (err) {
            console.error(err);
            return false;
        }
    }
    static async getAllHotels() {
        const token = this.getToken();
        try {
            const response = await fetch('http://localhost:5000/api/bookings', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            return await response.json();
        } catch (err) {
            console.error(err);
            return [];
        }
    }
    static async createHotel(hotelData) {
        const token = this.getToken();
        try {
            const response = await fetch('http://localhost:5000/api/bookings/hotels', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(hotelData)
            });
            return await response.json();
        } catch (err) {
            console.error(err);
            return null;
        }
    }
    static async getAllBookings() {
        const token = this.getToken();
        try {
            const response = await fetch('http://localhost:5000/api/bookings/admin/all', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            return await response.json();
        } catch (err) {
            console.error(err);
            return [];
        }
    }
}
