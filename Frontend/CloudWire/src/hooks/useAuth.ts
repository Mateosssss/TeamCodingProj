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

      await new Promise((resolve) => setTimeout(resolve, 1000));
      const mockResponse: TokenResponseDto = {
        accessToken: "sztuczny_token_do_prezentacji_123",
        refreshToken: "sztuczny_refresh_456",
      };

      // 4. Zapisujemy fałszywe tokeny w Zustandzie - BRAMA OTWARTA!
      setAuth(mockResponse);

      // const response = await axiosClient.post<TokenResponseDto>(
      //   "/api/Auth/login",
      //   data,
      // );
      // setAuth(response.data);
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
