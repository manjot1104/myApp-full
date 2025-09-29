import api from "api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { API_URL } from "@env";

const api = api.create({
  baseURL: API_URL,
});

api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem("authToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
