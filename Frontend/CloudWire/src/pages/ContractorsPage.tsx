import { useState } from "react";
import { SearchBar } from "@/components/features/SearchBar";
import { ProjectCard } from "@/components/features/ProjectCard";
import { FeedbackModal } from "@/components/features/FeedbackModal";
import { useProjects, type Project } from "@/hooks/useProjects";

function ContractorsPage() {
  const { projects } = useProjects();
  const [selectedTaskForFeedback, setSelectedTaskForFeedback] =
    useState<Project | null>(null);

  const handleOpenFeedback = (project: Project) => {
    setSelectedTaskForFeedback(project);
  };

  return (
    <div className="p-4 lg:p-8 lg:ml-12">
      {/* NAGŁÓWEK I WYSZUKIWARKA */}
      <div className="flex flex-col">
        <h1 className="text-3xl lg:text-[40px] font-bold">Panel Wykonawcy</h1>
        <div className="w-full max-w-5xl mt-4 lg:mt-6">
          <SearchBar placeholder="Szukaj projektów" showFilters={true} />
        </div>
      </div>

      {/* LISTA PROJEKTÓW*/}
      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-6">Przypisane projekty</h2>
        <div>
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onActionsClick={handleOpenFeedback}
              showActions={true}
            />
          ))}
        </div>
      </div>

      {/* MODAL */}
      <FeedbackModal
        isOpen={!!selectedTaskForFeedback}
        // modal się zamyka to czyścimy wybrany projekt z pamięci
        onOpenChange={(open) => !open && setSelectedTaskForFeedback(null)}
      />
    </div>
  );
}

export default ContractorsPage;
