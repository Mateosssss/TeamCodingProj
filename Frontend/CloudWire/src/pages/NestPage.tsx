import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  MapPin,
  CheckCircle2,
  Sparkles,
  // UserRoundCheck,
  Hourglass,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/features/SearchBar";
import { ProjectCard } from "@/components/features/ProjectCard";
import { useProjects } from "@/hooks/useProjects";
// import { AddProjectModal } from "@/components/features/AddProjectModal";
import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";

// TODO: Dodaj funkcjonowanie przycisku "Dodaj rzut pomieszczenia, otwiera mi edytor zdj"
// TODO: Dodaj funkcjonowanie przycisku "Dodaj szafę"
// TODO: Dodaj funkcjonowanie przycisku "Dodaj gniazdo"
// TODO: W informacjach dodać zdjęcie
// TODO: Po kliknięcie na kartę pojawia się modal
// TODO: Dodać możliwość uwag dla gniazd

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

const tabs = ["POZIOMY", "INFORMACJE", "ZDJĘCIA"] as const;

const inputInfo = [
  {
    labelName: "Poziom",
    placeholderName: "0",
  },
  { labelName: "Oznaczenie techniczne", placeholderName: "P/0" },
  {
    labelName: "Kategoria i rodzaj kabla",
    placeholderName: "U/FTP 6A",
  },
  {
    labelName: "NVP",
    placeholderName: "77%",
  },
];

function NestPage() {
  const [activeTab, setActiveTab] = useState<
    "POZIOMY" | "INFORMACJE" | "ZDJĘCIA"
  >("POZIOMY");
  const { projects } = useProjects();
  return (
    <>
      <div className="p-4 ml-12 ">
        <div className="flex flex-col">
          <span className="text-3xl lg:text-[40px] font-bold">
            Instalacja sieci strukturalnej - Biurowiec Galaxy, P/0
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
          <div className="flex flex-col gap-4">
            <Button
              // onClick={() => setIsAddProjectModalOpen(true)}
              className="cursor-pointer h-10 w-[258px] bg-(--acent)"
            >
              DODAJ RZUT POMIESZCZENIA <Plus />
            </Button>
            <Button
              // onClick={() => setIsAddProjectModalOpen(true)}
              className="cursor-pointer h-10 w-[258px] bg-(--acent)"
            >
              DODAJ SZAFĘ <Plus />
            </Button>
            <Button
              // onClick={() => setIsAddProjectModalOpen(true)}
              className="cursor-pointer h-10 w-[258px] bg-(--acent)"
            >
              DODAJ GNIAZDO <Plus />
            </Button>
          </div>
        </div>
        <div className="flex justify-between mt-4 ">
          <div className="w-full h-14">
            <SearchBar placeholder="Szukaj projektów" showFilters={false} />
          </div>
        </div>
        <div className="flex bg-[#1e293b]/50 p-1 rounded-2xl mt-6 h-15 gap-4 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-xl text-sm font-bold transition-all  ${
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
          {activeTab === "POZIOMY" && (
            <div className="flex flex-col gap-4">
              {projects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  showActions={false}
                />
              ))}
            </div>
          )}

          {activeTab === "INFORMACJE" && (
            <div className="bg-(--acent)/30 p-8 rounded-2xl text-white">
              <div className="">
                {inputInfo.map((inputI) => (
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[14px] text-slate-300 ml-1">
                      {inputI.labelName}
                    </label>
                    <InputGroup className="bg-(--acent)/30 border-0 h-11 w-full rounded-xl">
                      <InputGroupInput
                        className="text-(--fontColor) placeholder:text-(--fontColor)/60 px-4 focus-visible:ring-0 focus-visible:ring-offset-0"
                        placeholder={inputI.placeholderName}
                        type="text"
                        readOnly
                      />
                    </InputGroup>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-col gap-1.5">
                <label className="text-[14px] text-slate-300 ml-1">Opis</label>
                <Textarea
                  className="bg-[#1e293b] border-0 rounded-[14px] resize-none min-h-[140px] p-4 text-(--fontColor) placeholder:text-(--fontColor)/60 text-[15px] focus-visible:ring-0 focus-visible:ring-offset-0"
                  placeholder="Wprowadź Opis..."
                />
              </div>
            </div>
          )}

          {activeTab === "ZDJĘCIA" && (
            <div className="bg-(--acent)/30 p-8 rounded-2xl text-white grid grid-cols-3 gap-4"></div>
          )}
        </div>
      </div>
    </>
  );
}

export default NestPage;
