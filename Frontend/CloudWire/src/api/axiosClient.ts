import axios from "axios";
import useAuthStore from "@/store/useAuthStore";
import type { TokenResponseDto } from "@/types/authType";

const axiosClient = axios.create({
  baseURL:
    "https://cloudwirewebapi-fug3d8ggewg2hgad.polandcentral-01.azurewebsites.net/",
  headers: {
    "Content-Type": "application/json",
  },
});

axiosClient.interceptors.request.use(
  (config) => {
    // Pobieramy token bezpośrednio z Zustand
    const token = useAuthStore.getState().accessToken;

    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

axiosClient.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const { refreshToken, sessionId } = useAuthStore.getState();

        if (!refreshToken || !sessionId) {
          throw new Error("Brak możliwości refreshToken");
        }

        const response = await axios.post<TokenResponseDto>(
          "https://cloudwirewebapi-fug3d8ggewg2hgad.polandcentral-01.azurewebsites.net/api/auth/refresh-token",
          { refreshToken, sessionId },
        );

        // Aktualizacja stanu w Zustand
        useAuthStore.getState().setAuth(response.data);

        // Aktualizujemy token w powtarzanym żądaniu
        originalRequest.headers["Authorization"] =
          `Bearer ${response.data.accessToken}`;

        return axiosClient(originalRequest);
      } catch (refreshError) {
        // Jeśli refreshToken jest nieprawidłowy to czyścimy autoryzacje
        useAuthStore.getState().clearAuth();
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  },
);

export default axiosClient;
