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
import { Plus, X } from "lucide-react";
import { Button } from "../ui/button";

interface FeedbackModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function FeedbackModal({ isOpen, onOpenChange }: FeedbackModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="bg-[#0B172D] border-0 text-(--fontColor) p-6 rounded-[24px] [&>button]:hidden shadow-2xl">
        <div className="flex items-center justify-between mb-4 relative">
          <DialogClose asChild>
            <button className="p-2 -ml-2 text-(--fontColor) hover:text-slate-300 transition-colors focus:outline-none">
              <X size={26} strokeWidth={2} />
            </button>
          </DialogClose>

          <DialogTitle className="text-2xl font-bold absolute left-1/2 -translate-x-1/2 tracking-wide">
            Uwagi
          </DialogTitle>
          <div className="w-10"></div>
        </div>

        {/* ZAWARTOŚĆ FORMULARZA */}
        <div className="flex flex-col gap-4 mt-2">
          {/* Poziom */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] text-slate-300 ml-2">Poziom</label>
            <InputGroup className="bg-(--acent)/30 border-0 h-10 w-full rounded-xl">
              <InputGroupInput
                className="text-(--fontColor)/60"
                placeholder="POZIOM -1, P/-1"
              />
              <InputGroupAddon align="inline-end">
                <button className="border-0 bg-transparent">
                  <Plus
                    size={20}
                    className="text-(--fontColor) cursor-pointer mr-2.5"
                  />
                </button>
              </InputGroupAddon>
            </InputGroup>
          </div>

          {/* Pomieszczenie */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] text-slate-300 ml-2">
              Pomieszczenie
            </label>
            <InputGroup className="bg-(--acent)/30 border-0 h-10 w-full rounded-xl">
              <InputGroupInput
                className="text-(--fontColor)/60"
                placeholder="Serwerownia 01, BUD-A-1-12 "
              />
              <InputGroupAddon align="inline-end">
                <button className="border-0 bg-transparent">
                  <Plus
                    size={20}
                    className="text-(--fontColor) cursor-pointer mr-2.5"
                  />
                </button>
              </InputGroupAddon>
            </InputGroup>
          </div>

          {/* Gniazdo */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] text-slate-300 ml-2">Gniazdo</label>
            <InputGroup className="bg-(--acent)/30 border-0 h-10 w-full rounded-xl">
              <InputGroupInput
                className="text-(--fontColor)/60"
                placeholder="GPD-01-01/02"
              />
              <InputGroupAddon align="inline-end">
                <button className="border-0 bg-transparent">
                  <Plus
                    size={20}
                    className="text-(--fontColor) cursor-pointer mr-2.5"
                  />
                </button>
              </InputGroupAddon>
            </InputGroup>
          </div>
          <Button className="bg-(--acent) mt-8 hover:bg-[#396180] transition">
            Dodaj
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
