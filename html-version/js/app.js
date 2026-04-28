
// ================= BASE API =================
const BASE_URL = "http://localhost:5000/api";


// ================= TOKEN HANDLING =================
function getToken() {
    return localStorage.getItem("token");
}

function setToken(token) {
    localStorage.setItem("token", token);
}

function logoutUser() {
    localStorage.removeItem("token");
    window.location.href = "login.html";
}


// ================= GENERIC API CALL =================
async function apiRequest(endpoint, method = "GET", body = null) {

    const headers = {
        "Content-Type": "application/json"
    };

    const token = getToken();

    if (token) {
        headers["Authorization"] = "Bearer " + token;
    }

    try {
        const res = await fetch(BASE_URL + endpoint, {
            method,
            headers,
            body: body ? JSON.stringify(body) : null
        });

        const data = await res.json();

        if (!res.ok) {
            throw new Error(data.error || data.msg || "API Error");
        }

        return data;

    } catch (error) {
        console.error("API Error:", error.message);
        return { error: error.message };
    }
}


// ================= AUTH =================
async function loginUser(email, password) {
    const res = await apiRequest("/login", "POST", { email, password });

    if (!res.error) {
        setToken(res.token);
        return true;
    }

    return res.error;
}

async function signupUser(name, email, password) {
    return await apiRequest("/signup", "POST", { name, email, password });
}


// ================= USER =================
async function getProfile() {
    return await apiRequest("/user/profile");
}

async function updateProfile(data) {
    return await apiRequest("/user/profile", "PUT", data);
}


// ================= PACKAGES =================
async function getPackages(query = "") {
    return await apiRequest("/packages" + query);
}

async function getPackageById(id) {
    return await apiRequest("/packages/" + id);
}


// ================= BOOKINGS =================
async function createBooking(data) {
    return await apiRequest("/bookings", "POST", data);
}

async function getBookings() {
    return await apiRequest("/bookings");
}

async function cancelBooking(id) {
    return await apiRequest("/bookings/" + id, "DELETE");
}


// ================= PAYMENT =================
async function processPayment(data) {
    return await apiRequest("/payment", "POST", data);
}


// ================= CONTACT =================
async function sendMessage(data) {
    return await apiRequest("/contact", "POST", data);
}


// ================= UTILITIES =================

// Redirect if not logged in
function requireAuth() {
    if (!getToken()) {
        window.location.href = "login.html";
    }
}

// Format price
function formatPrice(price) {
    return "₹" + Number(price).toLocaleString();
}

// Show alert
function showAlert(msg) {
    alert(msg);
}