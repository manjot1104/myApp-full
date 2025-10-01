import axios from "axios"; // axios import zaruri hai
import AsyncStorage from "@react-native-async-storage/async-storage";
import { API_URL } from "@env";

// Axios instance create karo
const api = axios.create({
  baseURL: API_URL,
});

// Token ke liye interceptor
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem("authToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
