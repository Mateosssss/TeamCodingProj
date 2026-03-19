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
import { X, Phone, Mail, MessageSquare } from "lucide-react";
import { Button } from "../ui/button";

interface HelpModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

// TODO: zmienić Telefon i email na static a opinie jako textArea i dodać przycisk przeslij formularz

export function HelpModal({ isOpen, onOpenChange }: HelpModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="bg-[#0f172a] border-0 text-(--fontColor) p-6 rounded-[24px] [&>button]:hidden shadow-2xl">
        <div className="flex items-center justify-between mb-4 relative">
          <DialogClose asChild>
            <button className="p-2 -ml-2 text-(--fontColor) hover:text-slate-300 transition-colors focus:outline-none">
              <X size={26} strokeWidth={2} />
            </button>
          </DialogClose>

          <DialogTitle className="text-2xl font-bold absolute left-1/2 -translate-x-1/2">
            Pomoc
          </DialogTitle>
        </div>
        <div className="gap-x-8 gap-y-6">
          <div className="flex flex-col gap-5">
            {/* Telefon do administratora */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[14px] text-slate-300 ml-1">
                Telefon do administratora
              </label>
              <InputGroup className="bg-[#1e293b] border-0 h-11 w-full rounded-xl">
                <InputGroupInput
                  className="text-(--fontColor) placeholder:text-(--fontColor)/60 px-4 focus-visible:ring-0 focus-visible:ring-offset-0"
                  placeholder="+48 123 456 789"
                  type="text"
                />
                <InputGroupAddon align="inline-end">
                  <button className="border-0 bg-transparent flex items-center h-full px-3 outline-none">
                    <Phone size={20} className="text-(--fontColor)" />
                  </button>
                </InputGroupAddon>
              </InputGroup>
            </div>

            {/* E-mail do administratora */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[14px] text-slate-300 ml-1">
                E-mail do administratora{" "}
              </label>
              <InputGroup className="bg-[#1e293b] border-0 h-11 w-full rounded-xl">
                <InputGroupInput
                  className="text-(--fontColor) placeholder:text-(--fontColor)/60 px-4 focus-visible:ring-0 focus-visible:ring-offset-0"
                  placeholder="admin@claudwire.pl"
                  type="text"
                />
                <InputGroupAddon align="inline-end">
                  <button className="border-0 bg-transparent flex items-center h-full px-3 outline-none">
                    <Mail size={20} className="text-(--fontColor)" />
                  </button>
                </InputGroupAddon>
              </InputGroup>
            </div>

            {/* Wyślij opinię */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[14px] text-slate-300 ml-1">E-mail</label>
              <InputGroup className="bg-[#1e293b] border-0 h-11 w-full rounded-xl">
                <InputGroupInput
                  className="text-(--fontColor) placeholder:text-(--fontColor)/60 px-4 focus-visible:ring-0 focus-visible:ring-offset-0"
                  placeholder="Wyraź swoją opinię"
                  type="text"
                />
                <InputGroupAddon align="inline-end">
                  <button className="border-0 bg-transparent flex items-center h-full px-3 outline-none">
                    <MessageSquare size={20} className="text-(--fontColor)" />
                  </button>
                </InputGroupAddon>
              </InputGroup>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
