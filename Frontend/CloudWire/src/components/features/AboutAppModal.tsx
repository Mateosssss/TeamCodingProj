import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Bold, X } from "lucide-react";
import { Button } from "../ui/button";
import Logo from "@/assets/Logo.png";
interface AboutAppModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AboutAppModal({ isOpen, onOpenChange }: AboutAppModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="bg-[#0f172a] border-0 text-(--fontColor) p-6 rounded-[24px] [&>button]:hidden shadow-2xl">
        <div className="flex items-center justify-between mb-4 relative">
          <DialogClose asChild>
            <button className="p-2 -ml-2 text-(--fontColor) hover:text-slate-300 transition-colors focus:outline-none">
              <X size={26} strokeWidth={2} />
            </button>
          </DialogClose>

          <DialogTitle className="text-2xl font-bold absolute left-1/2 -translate-x-1/2 ">
            O Aplikacji
          </DialogTitle>
        </div>
        <div className="bg-(--blueLight)/5 border-white/20 border rounded-2xl flex flex-col justify-center items-center">
          <img src={Logo} alt="logo" className="w-fit mt-8" />
          <span className="mt-4 mb-4 pl-6 pr-6">
            <strong>ClaudWire</strong> to aplikacja wspierająca zarządzanie
            dokumentacją instalacji okablowania strukturalnego. Umożliwia
            centralne gromadzenie danych projektowych, zdjęć, rzutów budynków
            oraz wyników pomiarów w jednym systemie.
          </span>
          <span className="mb-8 pl-6 pr-6">
            Dzięki <strong>ClaudWire</strong> zespoły instalacyjne, kierownicy
            projektów oraz inwestorzy mogą na bieżąco monitorować postęp prac,
            weryfikować dokumentację i przeprowadzać odbiory instalacji. System
            automatyzuje również generowanie dokumentacji powykonawczej.
          </span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
