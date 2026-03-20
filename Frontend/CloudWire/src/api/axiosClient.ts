import axios from "axios";
import useAuthStore from "@/store/useAuthStore";
import type { TokenResponseDto } from "@/types/authType";

const axiosClient = axios.create({
  baseURL:
    "https://cloudwirewebapi-fug3d8ggewg2hgad.polandcentral-01.azurewebsites.net/",
  headers: { "X-Custom-Header": "foobar", "Content-Type": "application/json" },
});

axiosClient.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().accessToken;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

axiosClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const request = error.config;

    if (request.url?.includes("/auth/refresh")) {
      useAuthStore.getState().clearAuth();
      return Promise.reject(error);
    }

    if (error.response?.status === 401 && !request._retry) {
      request._retry = true;
      try {
        const { refreshToken, sessionId } = useAuthStore.getState();
        if (!refreshToken || !sessionId) return Promise.reject(error);

        const { data } = await axiosClient.post<TokenResponseDto>(
          "https://cloudwirewebapi-fug3d8ggewg2hgad.polandcentral-01.azurewebsites.net/api/auth/refresh-token",
          {
            refreshToken,
            sessionId,
          },
        );

        useAuthStore.getState().setAuth(data);
        request.headers.Authorization = `Bearer ${data.accessToken}`;
        return axiosClient(request);
      } catch (refreshError) {
        useAuthStore.getState().clearAuth();
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  },
);

export default axiosClient;
