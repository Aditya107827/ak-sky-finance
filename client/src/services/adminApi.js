
const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

let csrfToken = null;

async function getCsrfToken() {
  const response = await fetch(`${API_BASE_URL}/auth/csrf-token`, {
    method: "GET",
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to get CSRF token.");
  }

  csrfToken = data.csrfToken;
  return csrfToken;
}

async function adminRequest(endpoint, options = {}) {
  const method = (options.method || "GET").toUpperCase();

  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (!["GET", "HEAD", "OPTIONS"].includes(method)) {
    headers["X-CSRF-Token"] = await getCsrfToken();
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    method,
    credentials: "include",
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong.");
  }

  return data;
}

export const adminApi = {
  login: (credentials) =>
    adminRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    }),

  logout: () =>
    adminRequest("/auth/logout", {
      method: "POST",
    }),

  getMe: () => adminRequest("/auth/me"),

  getEnquiries: (query = "") =>
    adminRequest(`/enquiries${query}`),

  getStats: () => adminRequest("/enquiries/stats"),

  getEnquiryById: (id) =>
    adminRequest(`/enquiries/${id}`),

  changePassword: (passwordData) =>
    adminRequest("/auth/password", {
      method: "PATCH",
      body: JSON.stringify(passwordData),
    }),

  updateEnquiryStatus: (id, status) =>
    adminRequest(`/enquiries/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),
};
