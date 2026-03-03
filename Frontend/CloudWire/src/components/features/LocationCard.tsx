import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { MapPin } from "lucide-react";

interface LocationCardProps {
  title: string;
  location: string;
}

export function LocationCard({ title, location }: LocationCardProps) {
  return (
    <Card className="bg-(--acent)/30 border-0 text-(--fontColor) w-[260px] h-[118px] flex flex-col justify-center rounded-[24px] m-2">
      <CardHeader>
        <span className="">{title}</span>
      </CardHeader>
      <CardContent className="flex gap-2 items-center">
        <MapPin size={20} className="shrink-0" />
        <span className="truncate">{location}</span>
      </CardContent>
    </Card>
  );
}
