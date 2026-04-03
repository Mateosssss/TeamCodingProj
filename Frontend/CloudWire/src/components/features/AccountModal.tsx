import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { PencilIcon, X } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Button } from "../ui/button";

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}
// TODO: Dodać awatar użytkownika
export function AccountModal({ isOpen, onClose }: AccountModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="bg-[#0f172a] border-0 text-(--fontColor) p-8 sm:p-10 max-w-[800px] rounded-[24px] shadow-2xl [&>button]:hidden">
        <div className="flex items-center justify-between mb-4 relative">
          <DialogClose asChild>
            <button className="p-2 -ml-2 text-(--fontColor) hover:text-slate-300 transition-colors focus:outline-none">
              <X size={26} strokeWidth={2} />
            </button>
          </DialogClose>

          <DialogTitle className="text-2xl font-bold absolute left-1/2 -translate-x-1/2 tracking-wide">
            Konto
          </DialogTitle>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          {/* LEWA KOLUMNA */}
          <div className="flex flex-col gap-5">
            {/* Stanowisko */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[14px] text-slate-300 ml-1">
                Stanowisko
              </label>
              <InputGroup className="bg-[#1e293b] border-0 h-11 w-full rounded-xl">
                <InputGroupInput
                  className="text-(--fontColor) placeholder:text-(--fontColor)/60 px-4 focus-visible:ring-0 focus-visible:ring-offset-0"
                  placeholder="Wykonawca"
                  type="text"
                />
                <InputGroupAddon align="inline-end">
                  <button className="border-0 bg-transparent flex items-center h-full px-3 outline-none">
                    <PencilIcon size={20} className="text-(--fontColor)" />
                  </button>
                </InputGroupAddon>
              </InputGroup>
            </div>

            {/* Nr telefonu */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[14px] text-slate-300 ml-1">
                Nr telefonu
              </label>
              <InputGroup className="bg-[#1e293b] border-0 h-11 w-full rounded-xl">
                <InputGroupInput
                  className="text-(--fontColor) placeholder:text-(--fontColor)/60 px-4 focus-visible:ring-0 focus-visible:ring-offset-0"
                  placeholder="+48 123 456 789"
                  type="text"
                />
                <InputGroupAddon align="inline-end">
                  <button className="border-0 bg-transparent flex items-center h-full px-3 outline-none">
                    <PencilIcon size={20} className="text-(--fontColor)" />
                  </button>
                </InputGroupAddon>
              </InputGroup>
            </div>

            {/* E-mail */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[14px] text-slate-300 ml-1">E-mail</label>
              <InputGroup className="bg-[#1e293b] border-0 h-11 w-full rounded-xl">
                <InputGroupInput
                  className="text-(--fontColor) placeholder:text-(--fontColor)/60 px-4 focus-visible:ring-0 focus-visible:ring-offset-0"
                  placeholder="example@gmail.com"
                  type="text"
                />
                <InputGroupAddon align="inline-end">
                  <button className="border-0 bg-transparent flex items-center h-full px-3 outline-none">
                    <PencilIcon size={20} className="text-(--fontColor)" />
                  </button>
                </InputGroupAddon>
              </InputGroup>
            </div>
          </div>

          {/* PRAWA KOLUMNA */}
          <div className="flex flex-col gap-5">
            {/* Obecne hasło */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[14px] text-slate-300 ml-1">
                Obecne hasło
              </label>
              <InputGroup className="bg-[#1e293b] border-0 h-11 w-full rounded-xl">
                <InputGroupInput
                  className="text-(--fontColor) placeholder:text-(--fontColor)/60 px-4 focus-visible:ring-0 focus-visible:ring-offset-0"
                  placeholder="•••••••••••"
                  type="text"
                />
              </InputGroup>
            </div>

            {/* Nowe hasło */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[14px] text-slate-300 ml-1">
                Nowe hasło
              </label>
              <InputGroup className="bg-[#1e293b] border-0 h-11 w-full rounded-xl">
                <InputGroupInput
                  className="text-(--fontColor) placeholder:text-(--fontColor)/60 px-4 cursor-pointer focus-visible:ring-0 focus-visible:ring-offset-0"
                  placeholder="Min. liczba znaków: 8"
                  readOnly
                />
              </InputGroup>
            </div>

            {/* Potwierdź hasło */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[14px] text-slate-300 ml-1">
                Potwierdź hasło
              </label>
              <InputGroup className="bg-[#1e293b] border-0 h-11 w-full rounded-xl">
                <InputGroupInput
                  className="text-(--fontColor) placeholder:text-(--fontColor)/60 px-4 cursor-pointer focus-visible:ring-0 focus-visible:ring-offset-0"
                  placeholder="Min. liczba znaków: 8"
                  readOnly
                  type="text"
                />
              </InputGroup>
            </div>
          </div>
        </div>
        {/* Przycisk dodaj */}
        <div className="flex justify-between">
          <Button
            className="bg-(--acent) mt-8 hover:bg-[#396180] transition"
            variant="secondary"
          >
            Zmień hasło
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
