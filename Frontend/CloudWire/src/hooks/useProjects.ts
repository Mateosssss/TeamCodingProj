import { useState, useEffect } from "react";
import type { ProjectDto, CreateProjectDto } from "../types/projectType";
import axiosClient from "@/api/axiosClient";
import useAuthStore from "@/store/useAuthStore";

export function useProjects() {
  const [projects, setProjects] = useState<ProjectDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const accessToken = useAuthStore((state) => state.accessToken);

  useEffect(() => {
    if (!accessToken) return;

    const fetchProjects = async () => {
      try {
        setIsLoading(true);
        const response = await axiosClient.get<ProjectDto[]>("/api/projects");
        setProjects(response.data);
      } catch (error) {
        console.error("Failed to fetch projects", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProjects();
  }, [accessToken]);

  return { projects, isLoading };
}

export const createProject = async (
  project: CreateProjectDto,
): Promise<ProjectDto> => {
  const response = axiosClient.post<ProjectDto>("/api/projects", project);
  return (await response).data;
};
