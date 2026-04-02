import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  MapPin,
  CheckCircle2,
  Sparkles,
  UserRoundCheck,
  Hourglass,
  Plus,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/features/SearchBar";
import { ProjectCard } from "@/components/features/ProjectCard";
import { useProjects } from "@/hooks/useProjects";
import { AddProjectModal } from "@/components/features/AddProjectModal";
import { useState } from "react";

// TODO: dokończyć panel z projektami
// TODO: Dodać funkcjonowanie dla dodaj projekt, po dodaniu projektu musi się to aktualizować wraz z statusem
// TODO: Dodać przechodzenie między stronami pod względem ID
const infobox = [
  {
    title: "Wszystkie projekty",
    value: "10",
    icon: MapPin,
    bgColor: "bg-[#008CFFE6]",
  },
  {
    title: "Nowe projekty",
    value: "2",
    icon: Sparkles,
    bgColor: "bg-[#DF2B5EE6]",
  },
  {
    title: "W trakcie",
    value: "6",
    icon: Hourglass,
    bgColor: "bg-[#FFA600E6]",
  },
  {
    title: "Zakończone",
    value: "1",
    icon: CheckCircle2,
    bgColor: "bg-[#079426E6]",
  },
  {
    title: "Odebrane",
    value: "1",
    icon: UserRoundCheck,
    bgColor: "bg-[#8800FFE6]",
  },
];

function HomePage() {
  const { projects } = useProjects();
  const [isAddProjectModalOpen, setIsAddProjectModalOpen] = useState(false);
  return (
    <>
      <div className="p-4 ml-12 ">
        <div className="flex flex-col">
          <span className="text-3xl lg:text-[40px] font-bold">Dashboard</span>
          <span className="text-[16px] text-(--blueLight)">
            Podgląd wszystkich lokalizacji i projektów
          </span>
        </div>
        <div className="flex gap-4 mt-16">
          {infobox.map((item) => (
            <Card
              key={item.title}
              className="bg-(--acent)/30 border-0 text-(--fontColor) w-[260px] h-[118px] flex flex-col justify-center rounded-[24px]"
            >
              <CardHeader>
                <span className="">{item.title}</span>
              </CardHeader>
              <CardContent className="flex justify-between items-center">
                {/* leading-none blokuje rozpychanie karty! */}
                <span className="text-4xl leading-none">{item.value}</span>
                <div
                  className={`p-3 rounded-2xl flex items-center justify-center ${item.bgColor}`}
                >
                  <item.icon size={24} className="text-white" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="flex justify-between mt-4 ">
          <div className="w-[770px] h-14">
            <SearchBar placeholder="Szukaj projektów" showFilters={false} />
          </div>
          <div className="">
            <Button
              onClick={() => setIsAddProjectModalOpen(true)}
              className="cursor-pointer h-14 w-[258px] bg-(--acent)"
            >
              DODAJ PROJEKT <Plus />
            </Button>
          </div>
        </div>
        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-6">Przypisane projekty</h2>
          <div className="">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                showActions={false}
              />
            ))}
          </div>
        </div>
        <AddProjectModal
          isOpen={isAddProjectModalOpen}
          onClose={() => setIsAddProjectModalOpen(false)}
        />
      </div>
    </>
  );
}

export default HomePage;
