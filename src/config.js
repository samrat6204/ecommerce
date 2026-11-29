// Set VITE_API_URL to override the backend address for this environment.
export const API_URL = (
  import.meta.env.VITE_API_URL || "https://saauzi-backend.onrender.com"
).replace(/\/+$/, "");
