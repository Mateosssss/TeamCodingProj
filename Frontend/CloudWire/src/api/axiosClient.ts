import axios from "axios";

const axiosClient = axios.create({
  baseURL:
    "https://cloudwirewebapi-fug3d8ggewg2hgad.polandcentral-01.azurewebsites.net/",
  headers: {
    "Content-Type": "application/json",
  },
});

axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("accessToken");

    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }

    return config;
  },

  (error) => {
    return Promise.reject(error);
  },
);

export default axiosClient;
