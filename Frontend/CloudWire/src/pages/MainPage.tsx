import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  MapPin,
  CheckCircle2,
  Sparkles,
  UserRoundCheck,
  Hourglass,
  Plus,
  Search,
} from "lucide-react";

import { Button } from "@/components/ui/button";

// TODO: dokończyć panel z projektami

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

function HomePage() {
  return (
    <>
      {/* TU JEST SZTYWNO BY WYGLĄDAŁO JAKO TAKO POTEM USUNAC I KOMENTARZ TEZ */}
      <div className="p-4 ml-12 ">
        <div className="flex flex-col">
          <span className="text-[40px]">Dashboard</span>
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
          <div className="w-[770px] h-18.75">
            <InputGroup className="bg-(--acent)/30 border-0">
              <InputGroupInput placeholder="Szukaj projektów" />
              <InputGroupAddon>
                <Search className="text-(--fontColor)" />
              </InputGroupAddon>
            </InputGroup>
          </div>
          <div className="">
            <Button className="cursor-pointer h-[75] w-[258px] bg-(--acent)">
              DODAJ PROJEKT <Plus />{" "}
            </Button>
          </div>
        </div>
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
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default HomePage;
