const rawApiUrl = (
  import.meta.env.VITE_API_URL || "https://mern-crud-backend-3f79.onrender.com"
).replace(/\/+$/, "");

export const API_URL = /^https?:\/\//i.test(rawApiUrl)
  ? rawApiUrl
  : `https://${rawApiUrl}`;
