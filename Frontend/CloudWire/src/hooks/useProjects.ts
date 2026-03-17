import { useState, useEffect } from "react";
import type { ProjectDto, CreateProjectDto } from "../types/projectType";
import axiosClient from "@/api/axiosClient";

export function useProjects() {
  const [projects, setProjects] = useState<ProjectDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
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
  }, []);

  return { projects, isLoading };
}

export const createProject = async (
  project: CreateProjectDto,
): Promise<ProjectDto> => {
  const response = axiosClient.post<ProjectDto>("api/projects", project);
  return (await response).data;
};
