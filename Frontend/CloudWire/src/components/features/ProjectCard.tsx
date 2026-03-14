import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { MapPin, ThumbsUp, ThumbsDown } from "lucide-react";
import { type ProjectDto, ProjectStatusLabels } from "@/types/projectType";

interface ProjectCardProps {
  project: ProjectDto;
  onActionsClick?: (project: ProjectDto) => void;
  showActions?: boolean;
}

export function ProjectCard({
  project,
  onActionsClick,
  showActions = true,
}: ProjectCardProps) {
  return (
    <Card className="bg-(--acent)/30 border-0 shadow-xl rounded-2xl flex flex-col gap-5 p-6 mt-4">
      <CardContent className="p-0 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-white font-bold text-xl">{project.title}</h3>
          <Badge
            className={`rounded-full px-4 py-1.5 font-bold text-[12px] ${ProjectStatusLabels[project.status] === "completed" ? "bg-[#079426]/90" : "bg-[#FFA600]/90"}`}
          >
            {ProjectStatusLabels[project.status]}
          </Badge>
        </div>

        {/* Adres 
        <div className="flex items-center gap-2 text-(--blueLight)">
          <MapPin className="w-5 h-5 shrink-0" strokeWidth={1.5} />
          <span className="text-sm">{project.address}</span>
        </div>
        */}
        {/* Pasek postępu */}
        <div className="flex flex-col gap-2.5">
          <div className="flex justify-between items-center text-sm">
            <span className="text-(--blueLight)">Postęp realizacji</span>
            <span className="font-semibold text-(--fontColor)">
              {project.progress}%
            </span>
          </div>
          <Progress
            value={project.progress}
            className="h-2.5 bg-[#051336] [&>div]:bg-[#0048FF]"
          />
        </div>

        {showActions && (
          <div className="flex gap-3 mt-1">
            <Button className="w-30 h-10 bg-[#079426]/90 hover:bg-[#046318] rounded-full shadow-md">
              <ThumbsUp />
            </Button>
            <Button
              onClick={() => onActionsClick?.(project)}
              className="w-30 h-10 bg-[#DF2B5E]/90 hover:bg-[#aa2148] rounded-full shadow-md"
            >
              <ThumbsDown />
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
