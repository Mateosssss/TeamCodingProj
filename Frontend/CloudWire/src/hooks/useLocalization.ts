import type {
  LocalizationDto,
  CreateLocalizationDto,
} from "./../types/locationType";
import { useState, useEffect } from "react";
import axiosClient from "@/api/axiosClient";
import useAuthStore from "@/store/useAuthStore";

export function useLocalization() {
  const [locations, setLocations] = useState<LocalizationDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const accessToken = useAuthStore((state) => state.accessToken);
  useEffect(() => {
    if (!accessToken) return;

    const fetchLocations = async () => {
      try {
        setIsLoading(true);
        const response =
          await axiosClient.get<LocalizationDto[]>("/api/locations");
        setLocations(response.data);
      } catch (error) {
        console.error("Failed to fetch locations", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLocations();
  }, [accessToken]);

  return { locations, isLoading };
}

export const createLocation = async (
  location: CreateLocalizationDto,
): Promise<LocalizationDto> => {
  const response = axiosClient.post<LocalizationDto>(
    "/api/locations",
    location,
  );
  return (await response).data;
};
