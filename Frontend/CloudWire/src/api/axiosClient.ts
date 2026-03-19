import axios from "axios";
import type { InternalAxiosRequestConfig } from "axios";
import useAuthStore from "@/store/useAuthStore";
import type { TokenResponseDto } from "@/types/authType";

interface RetryableRequest extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

const axiosClient = axios.create({
  baseURL:
    "https://cloudwirewebapi-fug3d8ggewg2hgad.polandcentral-01.azurewebsites.net/",
  headers: { "Content-Type": "application/json" },
});

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}> = [];

const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach((p) => (error ? p.reject(error) : p.resolve(token!)));
  failedQueue = [];
};

const getStore = () => useAuthStore.getState();

axiosClient.interceptors.request.use((config) => {
  const token = getStore().accessToken;
  if (token) config.headers["Authorization"] = `Bearer ${token}`;
  return config;
});

axiosClient.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config as RetryableRequest;

    if (!original || error.response?.status !== 401 || original._retry) {
      return Promise.reject(error);
    }

    if (isRefreshing) {
      return new Promise<string>((resolve, reject) =>
        failedQueue.push({ resolve, reject }),
      ).then((token) => {
        original.headers["Authorization"] = `Bearer ${token}`;
        return axiosClient(original);
      });
    }

    original._retry = true;
    isRefreshing = true;

    try {
      const { refreshToken, sessionId } = getStore();
      if (!refreshToken || !sessionId) throw new Error("Brak refresh tokenu");

      const { data } = await axios.post<TokenResponseDto>(
        "https://cloudwirewebapi-fug3d8ggewg2hgad.polandcentral-01.azurewebsites.net/api/auth/refresh-token",
        {
          refreshToken,
          sessionId,
        },
      );

      getStore().setAuth(data);
      processQueue(null, data.accessToken);

      original.headers["Authorization"] = `Bearer ${data.accessToken}`;
      return axiosClient(original);
    } catch (err) {
      processQueue(err, null);
      getStore().clearAuth();
      window.location.href = "/login";
      return Promise.reject(err);
    } finally {
      isRefreshing = false;
    }
  },
);

export default axiosClient;
