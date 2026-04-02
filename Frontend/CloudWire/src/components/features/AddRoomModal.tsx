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
import { Button } from "../ui/button";
import { useState } from "react";

interface AddRoomModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AddRoomModal({ isOpen, onClose }: AddRoomModalProps) {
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
          Dodaj Pomieszczenie
        </DialogTitle>

        <div className="gap-x-8 gap-y-6">
          <div className="flex flex-col gap-5">
            {/* Nazwa Pomieszczenia */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[14px] text-slate-300 ml-1">Klient</label>
              <InputGroup className="bg-[#1e293b] border-0 h-11 w-full rounded-xl">
                <InputGroupInput
                  className="text-(--fontColor) placeholder:text-(--fontColor)/60 px-4 focus-visible:ring-0 focus-visible:ring-offset-0"
                  placeholder="Serwerownia 01"
                  type="text"
                  value={client}
                  onChange={(e) => setClient(e.target.value)}
                />
              </InputGroup>
            </div>

            {/* Oznaczenie Techniczne */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[14px] text-slate-300 ml-1">
                Oznaczenie Techniczne
              </label>
              <InputGroup className="bg-[#1e293b] border-0 h-11 w-full rounded-xl">
                <InputGroupInput
                  className="text-(--fontColor) placeholder:text-(--fontColor)/60 px-4 cursor-pointer focus-visible:ring-0 focus-visible:ring-offset-0"
                  placeholder="BUD-A-1"
                />
                <InputGroupAddon align="inline-end">
                  <button className="border-0 bg-transparent flex items-center h-full px-3 outline-none">
                    <Plus size={20} className="text-(--fontColor)" />
                  </button>
                </InputGroupAddon>
              </InputGroup>
            </div>

            {/* Opis prac instalacyjnych */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[14px] text-slate-300 ml-1">
                Opis prac instalacyjnych
              </label>
              <InputGroup className="bg-[#1e293b] border-0 h-11 w-full rounded-xl">
                <InputGroupInput
                  className="text-(--fontColor) placeholder:text-(--fontColor)/60 px-4 focus-visible:ring-0 focus-visible:ring-offset-0"
                  placeholder="Wprowadź opis"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </InputGroup>
            </div>

            {/* Dokumentacja */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[14px] text-slate-300 ml-1">
                Dokumentacja
              </label>
              <InputGroup className="bg-[#1e293b] border-0 h-11 w-full rounded-xl">
                <InputGroupInput
                  className="text-(--fontColor) placeholder:text-(--fontColor)/60 px-4 focus-visible:ring-0 focus-visible:ring-offset-0"
                  placeholder="zlecenie.pdf"
                  type="text"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                />
              </InputGroup>
            </div>

            {/* Dodaj zdjęcia pomieszczenia */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[14px] text-slate-300 ml-1">
                Dodaj zdjęcia pomieszczenia
              </label>
              <InputGroup className="bg-[#1e293b] border-0 h-11 w-full rounded-xl">
                <InputGroupInput
                  className="text-(--fontColor) placeholder:text-(--fontColor)/60 px-4 focus-visible:ring-0 focus-visible:ring-offset-0"
                  placeholder="serwerownia.png"
                  type="text"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                />
              </InputGroup>
            </div>

            {/* Dodaj rzut pomieszczenia */}
            <div className="flex flex-col gap-1.5">
              <span className="text-[14px] text-slate-300 ml-1">
                Dodaj rzut pomieszczenia
              </span>
            </div>
          </div>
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
