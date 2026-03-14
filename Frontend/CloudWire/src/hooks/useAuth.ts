import { useState } from "react";
import axios from "axios";
import type { UserDtoLogin, TokenResponseDto } from "@/types/authType";
import axiosClient from "@/api/axiosClient";
import useAuthStore from "@/store/useAuthStore";

const useAuth = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const { setAuth } = useAuthStore();

  const login = async (data: UserDtoLogin) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await axiosClient.post<TokenResponseDto>(
        "/api/Auth/login",
        data,
      );
      setAuth(response.data);
      localStorage.setItem("accessToken", response.data.accessToken);
      console.log("Token:", response.data);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const message = err.response?.data?.message || "Błąd logowania";
        setError(message);
      } else {
        setError("Wystąpił nieoczekiwany błąd");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return { isLoading, error, login };
};

export default useAuth;
