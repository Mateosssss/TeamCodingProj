import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { TokenResponseDto } from "@/types/authType";

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  sessionId: string | null;
  isAuthenticated: boolean;
  // zapisuje dane po logowaniu
  setAuth: (data: TokenResponseDto) => void;
  // czyści stan przy wylogowaniu
  clearAuth: () => void;
}

const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      sessionId: null,

      setAuth: (data) =>
        set({
          accessToken: data.accessToken,
          refreshToken: data.refreshToken,
          sessionId: data.sessionId,
          isAuthenticated: true,
        }),

      clearAuth: () =>
        set({
          accessToken: null,
          refreshToken: null,
          sessionId: null,
          isAuthenticated: false,
        }),
    }),
    { name: "auth-storage", storage: createJSONStorage(() => localStorage) },
  ),
);

export default useAuthStore;
