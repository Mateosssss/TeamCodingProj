import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { File, MapPin } from "lucide-react";

// TODO: Pobrać odebrane projekty z API, max 5?
const items = [
  {
    title: "Magazyn",
    location: "WROCŁAW, ul. Magazynowa 66",
    status: "Odebrane",
  },
  {
    title: "Przychodnia",
    location: "OLSZTYN, ul. Owocowa 3",
    status: "Odebrane",
  },
  {
    title: "Magazyn",
    location: "WARSZAWA, ul. Fabryczna 10a",
    status: "Odebrane",
  },
  {
    title: "Fabryka Pepsi",
    location: "POZNAŃ, ul. Miłosna 56",
    status: "Odebrane",
  },
  {
    title: "Magazyn",
    location: "LUBLIN, ul. Miedzaiana 1",
    status: "Odebrane",
  },
];

function DocumentationPage() {
  return (
    <>
      <div className="p-4 ml-12 ">
        <div className="flex flex-col">
          <span className="text-[40px]">Generowanie dokumentacji</span>
        </div>
        <div className="flex gap-8">
          {/* ZAWARTOŚĆ DOKUMENTACJI */}
          <div className="flex flex-col w-[902px] h-[848px] rounded-[24px] bg-(--acent)/30">
            <span className="flex justify-center items-center pt-4 text-[32px]">
              Zawartość dokumentacji
            </span>
            {items.map((item) => (
              <Card
                key={item.title}
                className="bg-(--acent)/30 border-0 text-(--fontColor) w-[260px] h-[118px] flex flex-col justify-center rounded-[24px]   m-2"
              >
                <CardHeader>
                  <span className="">{item.title}</span>
                </CardHeader>
                <CardContent className="flex">
                  <MapPin />
                  {item.location}
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="flex flex-col gap-12">
            {/* SZABLONY RAPORTÓW */}
            <div className="flex flex-col rounded-[24px] bg-(--acent)/30 h-[400px] w-[434px]">
              <span className="text-[32px] flex justify-center items-center pt-4">
                Szablony raportów
              </span>
              <div className="flex flex-col gap-4 justify-center items-center mt-4">
                {/* PDF */}
                <Card className="bg-(--acent)/30 border-0 text-(--fontColor) w-[260px] h-[118px] flex flex-col justify-center rounded-[24px]   m-2">
                  <CardContent className="flex gap-2 justify-center items-center">
                    <div className="relative flex items-center justify-center w-12 h-12 shrink-0">
                      <File className="w-full h-full" strokeWidth={1.5} />
                      <span className="absolute mt-2 bg-red-600 text-[12px] font-extrabold px-1.5 ">
                        PDF
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[16px]">Raport dla inwestora</span>
                      <span className="text-[12px]">
                        Pełna dokumentacja powykonawcza (PDF)
                      </span>
                    </div>
                  </CardContent>
                </Card>
                {/* DOCX */}
                <Card className="bg-(--acent)/30 border-0 text-(--fontColor) w-[260px] h-[118px] flex flex-col justify-center rounded-[24px]   m-2">
                  <CardContent className="flex gap-2 justify-center items-center">
                    <div className="relative flex items-center justify-center w-12 h-12 shrink-0">
                      <File className="w-full h-full" strokeWidth={1.5} />
                      <span className="absolute mt-2 bg-(--acent) text-[12px] font-extrabold px-0.5 ">
                        DOCS
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[16px]">Raport dla inwestora</span>
                      <span className="text-[12px]">
                        Pełna dokumentacja powykonawcza (DOCX)
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
            {/* AKCJE */}
            <div className="flex flex-col rounded-[24px] bg-(--acent)/30 h-[400px] w-[434px]">
              <span>Akcje</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default DocumentationPage;
