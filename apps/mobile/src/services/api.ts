import axios, { AxiosInstance } from "axios";

const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_BASE_URL || "http://10.0.2.2:3000";

export const api: AxiosInstance = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
});

let accessToken: string | null = null;
let refreshToken: string | null = null;

export function setTokens(a: string, r: string) {
  accessToken = a;
  refreshToken = r;
  api.defaults.headers.common["Authorization"] = `Bearer ${a}`;
}

export function clearTokens() {
  accessToken = null;
  refreshToken = null;
  delete api.defaults.headers.common["Authorization"];
}

export function getTokens() {
  return { accessToken, refreshToken };
}

api.interceptors.response.use(
  (res) => res,
  async (err) => {
    const original = err.config;
    if (err.response?.status === 401 && !original._retry && refreshToken) {
      original._retry = true;
      try {
        const { data } = await axios.post(`${API_BASE_URL}/api/auth/refresh`, {
          refreshToken,
        });
        setTokens(data.accessToken, data.refreshToken);
        original.headers["Authorization"] = `Bearer ${data.accessToken}`;
        return api(original);
      } catch {
        clearTokens();
        return Promise.reject(err);
      }
    }
    return Promise.reject(err);
  },
);

export default api;
