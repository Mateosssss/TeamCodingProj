import { useState, useEffect } from "react";

export type ProjectStatus = "in_progress" | "completed";

export interface Project {
  id: number;
  title: string;
  address: string;
  progress: number;
  status: ProjectStatus;
  statusLabel: string;
}

const mockProjectsData: Project[] = [
  {
    id: 1,
    title: "Punkt Przeładunkowy",
    address: "TORUŃ, ul. Sikorskiego 3",
    progress: 65,
    status: "in_progress",
    statusLabel: "W trakcie",
  },
  {
    id: 2,
    title: "Punkt Przeładunkowy",
    address: "TORUŃ, ul. Sikorskiego 3",
    progress: 100,
    status: "completed",
    statusLabel: "Zakończony",
  },
  {
    id: 3,
    title: "Węzeł Betoniarski",
    address: "GDAŃSK, ul. Portowa 1",
    progress: 0,
    status: "in_progress",
    statusLabel: "W trakcie",
  },
];

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      setIsLoading(true);
      try {
        await new Promise((resolve) => setTimeout(resolve, 300));
        setProjects(mockProjectsData);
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
