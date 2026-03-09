import { Card, CardContent } from "@/components/ui/card";
import { File } from "lucide-react";

interface ReportTemplateCardProps {
  type: "PDF" | "DOCS";
  title: string;
  description: string;
  className?: string;
}

export function ReportTemplateCard({
  type,
  title,
  description,
  className = "",
}: ReportTemplateCardProps) {
  const badgeColor = type === "PDF" ? "bg-red-600" : "bg-(--acent)";

  return (
    <Card className="bg-(--acent)/30 border-0 text-(--fontColor) w-[380px] h-[118px] flex flex-col justify-center rounded-[24px] m-2">
      <CardContent className="flex gap-4 justify-start items-center p-6">
        <div className="relative flex items-center justify-center w-12 h-12 shrink-0">
          <File className="w-full h-full" strokeWidth={1.5} />
          <span
            className={`absolute mt-2 ${badgeColor} text-[10px] font-extrabold px-1 py-0.5 ${className}`}
          >
            {type}
          </span>
        </div>
        <div className="flex flex-col">
          <span className="text-[16px] font-semibold">{title}</span>
          <span className="text-[12px] text-slate-300">{description}</span>
        </div>
      </CardContent>
    </Card>
  );
}
