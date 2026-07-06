import axios from 'axios';
import { storageService } from './storageService';

// Android Emulator -> 10.0.2.2
const API_URL = process.env.EXPO_PUBLIC_API_URL || 'https://aurafit-ai-uemc.onrender.com';

console.log('================================');
console.log("******** NEW API FILE LOADED ********");
console.log("API URL =", API_URL);
console.log('================================');

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

api.interceptors.request.use(
  async (config) => {
    const token = await storageService.loadToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    console.log('REQUEST URL:', config.url);
    console.log('REQUEST BODY:', config.data);

    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => {
    console.log('RESPONSE:', response.data);
    return response;
  },
  (error) => {
    console.log('API ERROR:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default api;