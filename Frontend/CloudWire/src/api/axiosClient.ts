import type { TokenResponseDto } from "@/types/authType";
import axios from "axios";

const axiosClient = axios.create({
  baseURL:
    "https://cloudwirewebapi-fug3d8ggewg2hgad.polandcentral-01.azurewebsites.net/",
  headers: {
    "Content-Type": "application/json",
  },
});

axiosClient.interceptors.request.use(
  (response) => {
    const token = localStorage.getItem("accessToken");

    if (token) {
      response.headers["Authorization"] = `Bearer ${token}`;
    }

    return response;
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
    if (error.response?.status === 401) {
      const refreshToken = localStorage.getItem("refreshToken");
      const response = await axiosClient.post<TokenResponseDto>(
        "/api/auth/refresh-token",
        {
          refreshToken,
        },
      );

      const newAccessToken = response.data.accessToken;
      localStorage.setItem("accessToken", newAccessToken);

      error.config.headers["Authorization"] = `Bearer ${newAccessToken}`;
      return axiosClient(error.config);
    }

    return Promise.reject(error);
  },
);

export default axiosClient;
