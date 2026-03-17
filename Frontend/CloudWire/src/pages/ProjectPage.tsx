import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  MapPin,
  CheckCircle2,
  Sparkles,
  UserRoundCheck,
  Hourglass,
  Plus,
} from "lucide-react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/features/SearchBar";
import { ProjectCard } from "@/components/features/ProjectCard";
import { useProjects } from "@/hooks/useProjects";
import { AddProjectModal } from "@/components/features/AddProjectModal";
import { useState } from "react";

const infobox = [
  {
    title: "Wszystkie poziomy",
    value: "10",
    icon: MapPin,
    bgColor: "bg-[#008CFFE6]",
  },
  {
    title: "Nowe poziomy",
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
];

const tabs = ["POZIOMY", "INFORMACJE", "ZDJĘCIA", "ZESPÓŁ"] as const;

function HomePage() {
  const [activeTab, setActiveTab] = useState<
    "POZIOMY" | "INFORMACJE" | "ZDJĘCIA" | "ZESPÓŁ"
  >("POZIOMY");
  const { projects } = useProjects();
  return (
    <>
      <div className="p-4 ml-12 ">
        <div className="flex flex-col">
          <span className="text-3xl lg:text-[40px] font-bold">
            Instalacja sieci strukturalnej - Biurowiec Galaxy
          </span>
          <span className="text-[16px] text-(--blueLight)">
            informacje z api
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
              DODAJ PROJEKT <Plus />{" "}
            </Button>
          </div>
        </div>
        <div className="flex bg-[#1e293b]/50 p-1 rounded-2xl w-fit mb-6">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${
                activeTab === tab
                  ? "bg-[#4b91b1] text-white shadow-lg"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="mt-4">
          {activeTab === "POZIOMY" && <ul className="flex flex-col gap-4"></ul>}

          {activeTab === "INFORMACJE" && (
            <div className="bg-[#1e293b] p-8 rounded-2xl text-white">
              <h2 className="text-xl mb-4">Szczegóły projektu</h2>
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
          )}

          {activeTab === "ZDJĘCIA" && (
            <div className="grid grid-cols-3 gap-4"></div>
          )}

          {activeTab === "ZESPÓŁ" && (
            <div className="flex flex-col gap-2">
              <p className="text-white">
                Lista serwisantów przypisanych do projektu:
              </p>
              {/* Tutaj lista osób */}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default HomePage;
