import { LocationCard } from "@/components/features/LocationCard";
import { ReportTemplateCard } from "@/components/features/ReportTemplateCard";

// TODO: Pobrać odebrane projekty z API, max 5?
// TODO: Poprawić stylizacje
// TODO: Dokończyć div Akcje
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
    location: "LUBLIN, ul. Miedziana 1",
    status: "Odebrane",
  },
];

function DocumentationPage() {
  return (
    <>
      <div className="p-4 ml-12 ">
        <div className="flex flex-col">
          <span className="text-3xl lg:text-[40px] font-bold ">
            Generowanie dokumentacji
          </span>
        </div>
        <div className="flex gap-8 mt-16">
          {/* ZAWARTOŚĆ DOKUMENTACJI */}
          <div className="flex flex-col w-[902px] h-[848px] rounded-[24px] bg-(--acent)/30">
            <span className="flex justify-center items-center pt-4 text-[32px]">
              Zawartość dokumentacji
            </span>
            <div className="flex flex-col justify-center mt-4 p-4">
              {items.map((item) => (
                <LocationCard
                  key={item.location}
                  title={item.title}
                  location={item.location}
                />
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-12">
            {/* SZABLONY RAPORTÓW */}
            <div className="flex flex-col rounded-[24px] bg-(--acent)/30 h-[400px] w-[434px]">
              <span className="text-[32px] flex justify-center items-center pt-4">
                Szablony raportów
              </span>
              <div className="flex flex-col gap-4 justify-center items-center mt-4 ">
                {/* PDF */}
                <ReportTemplateCard
                  type="PDF"
                  title="Raport dla inwestora"
                  description="Pełna dokumentacja powykonawcza (PDF)"
                  className="px-2"
                />
                {/* DOCX */}
                <ReportTemplateCard
                  type="DOCS"
                  title="Raport dla inwestora"
                  description="Pełna dokumentacja powykonawcza (DOCX)"
                />
              </div>
            </div>
            {/* AKCJE */}
            <div className="flex flex-col rounded-[24px] bg-(--acent)/30 h-[400px] w-[434px]">
              <span className="text-[32px] flex justify-center items-center pt-4">
                Akcje
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default DocumentationPage;
