import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Plus } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "../ui/button";
import { useState } from "react";
import { createProject } from "@/hooks/useProjects";

interface AddProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AddProjectModal({ isOpen, onClose }: AddProjectModalProps) {
  const [client, setClient] = useState<string>(""); // klient
  const [name, setName] = useState<string>(""); // Nazwa
  const [startDay, setStartDay] = useState<Date>(new Date()); // Data rozpoczecia
  const [city, setCity] = useState<string>(""); // Miasto
  const [servicetechnicians, setServicetechnicians] = useState<string>(""); // serwisanci
  const [street, setStreet] = useState<string>(""); // Ulica
  const [telNumber, setTelNumber] = useState<string>(""); // Kontakt
  const [description, setDescription] = useState<string>(""); // Opis
  const [isSubmitting, setIsSubmitting] = useState(false); // Stan dla przycisku dodaj

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="bg-[#0f172a] border-0 text-(--fontColor) p-8 sm:p-10 max-w-[800px] rounded-[24px] shadow-2xl [&>button]:hidden">
        <DialogTitle className="text-3xl sm:text-[32px] font-bold text-center mb-10 tracking-wide">
          Dodaj Projekt
        </DialogTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          {/* LEWA KOLUMNA */}
          <div className="flex flex-col gap-5">
            {/* Klient */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[14px] text-slate-300 ml-1">Klient</label>
              <InputGroup className="bg-[#1e293b] border-0 h-11 w-full rounded-xl">
                <InputGroupInput
                  className="text-(--fontColor) placeholder:text-(--fontColor)/60 px-4 focus-visible:ring-0 focus-visible:ring-offset-0"
                  placeholder="NEUCA S.A."
                  type="text"
                  value={client}
                  onChange={(e) => setClient(e.target.value)}
                />
              </InputGroup>
            </div>

            {/* Zdjęcia lokalizacji */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[14px] text-slate-300 ml-1">
                Zdjęcia lokalizacji
              </label>
              <InputGroup className="bg-[#1e293b] border-0 h-11 w-full rounded-xl">
                <InputGroupInput
                  className="text-(--fontColor) placeholder:text-(--fontColor)/60 px-4 cursor-pointer focus-visible:ring-0 focus-visible:ring-offset-0"
                  placeholder="Dodaj zdjęcia lokalizacji"
                  readOnly
                />
                <InputGroupAddon align="inline-end">
                  <button className="border-0 bg-transparent flex items-center h-full px-3 outline-none">
                    <Plus size={20} className="text-(--fontColor)" />
                  </button>
                </InputGroupAddon>
              </InputGroup>
            </div>

            {/* Miasto */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[14px] text-slate-300 ml-1">Miasto</label>
              <InputGroup className="bg-[#1e293b] border-0 h-11 w-full rounded-xl">
                <InputGroupInput
                  className="text-(--fontColor) placeholder:text-(--fontColor)/60 px-4 focus-visible:ring-0 focus-visible:ring-offset-0"
                  placeholder="Toruń"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </InputGroup>
            </div>

            {/* Ulica, nr */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[14px] text-slate-300 ml-1">
                Ulica, nr
              </label>
              <InputGroup className="bg-[#1e293b] border-0 h-11 w-full rounded-xl">
                <InputGroupInput
                  className="text-(--fontColor) placeholder:text-(--fontColor)/60 px-4 focus-visible:ring-0 focus-visible:ring-offset-0"
                  placeholder="ul. Sikorskiego 25"
                  type="text"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                />
              </InputGroup>
            </div>
          </div>

          {/* PRAWA KOLUMNA */}
          <div className="flex flex-col gap-5">
            {/* Nazwa */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[14px] text-slate-300 ml-1">Nazwa</label>
              <InputGroup className="bg-[#1e293b] border-0 h-11 w-full rounded-xl">
                <InputGroupInput
                  className="text-(--fontColor) placeholder:text-(--fontColor)/60 px-4 focus-visible:ring-0 focus-visible:ring-offset-0"
                  placeholder="Świat Zdrowia"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </InputGroup>
            </div>

            {/* Data rozpoczęcia */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[14px] text-slate-300 ml-1">
                Data rozpoczęcia
              </label>
              <InputGroup className="bg-[#1e293b] border-0 h-11 w-full rounded-xl">
                <InputGroupInput
                  className="text-(--fontColor) placeholder:text-(--fontColor)/60 px-4 cursor-pointer focus-visible:ring-0 focus-visible:ring-offset-0"
                  placeholder="dd.mm.rrrr"
                  readOnly
                  // type="string"
                  // value={startDay}
                  // onChange={(e) => setstartDay(e.target.value)}
                />
                <InputGroupAddon align="inline-end">
                  <button className="border-0 bg-transparent flex items-center h-full px-3 outline-none">
                    <Plus size={20} className="text-(--fontColor)" />
                  </button>
                </InputGroupAddon>
              </InputGroup>
            </div>

            {/* Serwisanci */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[14px] text-slate-300 ml-1">
                Serwisanci
              </label>
              <InputGroup className="bg-[#1e293b] border-0 h-11 w-full rounded-xl">
                <InputGroupInput
                  className="text-(--fontColor) placeholder:text-(--fontColor)/60 px-4 cursor-pointer focus-visible:ring-0 focus-visible:ring-offset-0"
                  placeholder="Lista Serwisantów"
                  readOnly
                  type="text"
                  value={servicetechnicians}
                  onChange={(e) => setServicetechnicians(e.target.value)}
                />
                <InputGroupAddon align="inline-end">
                  <button className="border-0 bg-transparent flex items-center h-full px-3 outline-none">
                    <Plus size={20} className="text-(--fontColor)" />
                  </button>
                </InputGroupAddon>
              </InputGroup>
            </div>

            {/* Kontakt */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[14px] text-slate-300 ml-1">Kontakt</label>
              <InputGroup className="bg-[#1e293b] border-0 h-11 w-full rounded-xl">
                <InputGroupInput
                  className="text-(--fontColor) placeholder:text-(--fontColor)/60 px-4 focus-visible:ring-0 focus-visible:ring-offset-0"
                  placeholder="Nr telefonu"
                  type="text"
                  value={telNumber}
                  onChange={(e) => setTelNumber(e.target.value)}
                />
              </InputGroup>
            </div>
          </div>
        </div>

        {/* Opis (Pełna szerokość) */}
        <div className="mt-6 flex flex-col gap-1.5">
          <label className="text-[14px] text-slate-300 ml-1">Opis</label>
          <Textarea
            className="bg-[#1e293b] border-0 rounded-[14px] resize-none min-h-[140px] p-4 text-(--fontColor) placeholder:text-(--fontColor)/60 text-[15px] focus-visible:ring-0 focus-visible:ring-offset-0"
            placeholder="Wprowadź Opis..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        {/* Przycisk dodaj i anuluj */}
        <div className="flex justify-between">
          <DialogClose asChild>
            <Button variant="destructive">Anuluj</Button>
          </DialogClose>
          <Button
            variant="secondary"
            // onClick={handleAddProject}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Dodawanie..." : "Dodaj"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
