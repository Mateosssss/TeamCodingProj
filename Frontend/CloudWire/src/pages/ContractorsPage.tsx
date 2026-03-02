import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  SlidersHorizontal,
  SearchIcon,
  MapPin,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

const projectsData = [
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

function ContractorsPage() {
  return (
    <div className="p-4 lg:p-8 lg:ml-12">
      {/* NAGŁÓWEK I WYSZUKIWARKA */}
      <div className="flex flex-col">
        <h1 className="text-3xl lg:text-[40px] font-bold">Panel Wykonawcy</h1>

        <div className="w-full max-w-5xl mt-4 lg:mt-6">
          <InputGroup className="bg-(--acent)/30 border-0 h-[14rem] sm:h-[70px] w-full rounded-xl">
            <InputGroupAddon>
              <SearchIcon
                size={24}
                className="text-(--fontColor) ml-2 sm:size-8"
              />
            </InputGroupAddon>

            <InputGroupInput
              className="text-[16px] outline-none"
              placeholder="Szukaj projektów"
            />

            <InputGroupAddon align="inline-end">
              <button className="p-2 hover:bg-black/5 rounded-md transition-colors">
                <SlidersHorizontal className="text-(--fontColor) mr-2" />
              </button>
            </InputGroupAddon>
          </InputGroup>
        </div>
      </div>

      {/* LISTA PROJEKTÓW*/}
      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-6">Przypisane projekty</h2>
        <div className="">
          {projectsData.map((project) => (
            <Card
              key={project.id}
              className="bg-(--acent)/30 border-0 shadow-xl rounded-2xl flex flex-col gap-5 p-6 mt-4"
            >
              <CardContent className="p-0 flex flex-col gap-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-white font-bold text-xl">
                    {project.title}
                  </h3>
                  <Badge
                    className={`rounded-full px-4 py-1.5 font-bold text-[12px] ${project.status === "completed" ? "bg-[#079426]/90" : "bg-[#FFA600]/90"}`}
                  >
                    {project.statusLabel}
                  </Badge>
                </div>

                {/* Adres */}
                <div className="flex items-center gap-2 text-(--blueLight)">
                  <MapPin className="w-5 h-5 shrink-0" strokeWidth={1.5} />
                  <span className="text-sm">{project.address}</span>
                </div>

                {/* Pasek postępu */}
                <div className="flex flex-col gap-2.5">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-(--blueLight)">
                      Postęp realizacji
                    </span>
                    <span className="font-semibold text-(--fontColor)">
                      {project.progress}%
                    </span>
                  </div>
                  <Progress
                    value={project.progress}
                    className="h-2.5 bg-[#051336] [&>div]:bg-[#0048FF]"
                  />
                </div>
                <div className="flex gap-3 mt-1">
                  <Button className="w-30 h-10 bg-[#079426]/90 hover:bg-[#046318] rounded-full shadow-md">
                    <ThumbsUp />
                  </Button>
                  <Button className="w-30 h-10 bg-[#DF2B5E]/90 hover:bg-[#aa2148] rounded-full shadow-md">
                    <ThumbsDown />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ContractorsPage;
