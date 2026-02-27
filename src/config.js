// Configuration for API toggle
export const USE_BACKEND = import.meta.env.VITE_USE_BACKEND === 'true';
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
