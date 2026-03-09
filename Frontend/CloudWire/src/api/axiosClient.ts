import axios from "axios";

const axiosClient = axios.create({
  baseURL:
    "https://cloudwirewebapi-fug3d8ggewg2hgad.polandcentral-01.azurewebsites.net/",
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosClient;
