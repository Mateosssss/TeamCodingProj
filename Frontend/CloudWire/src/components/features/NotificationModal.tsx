import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { ArrowLeftIcon, Settings, X } from "lucide-react";
import { Button } from "../ui/button";
import { useState } from "react";

interface NotificationModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

const modeModal = ["POWIADOMIENIA", "USTAWIENIA"] as const;

export function NotificationModal({
  isOpen,
  onOpenChange,
}: NotificationModalProps) {
  const [activeModeModal, setActiveModeModal] = useState<
    "POWIADOMIENIA" | "USTAWIENIA"
  >("POWIADOMIENIA");
  return (
    <>
      <Dialog open={isOpen} onOpenChange={onOpenChange}>
        <DialogContent className="bg-[#0f172a] border-0 text-(--fontColor) p-6 rounded-[24px] [&>button]:hidden shadow-2xl">
          <div className="flex items-center justify-between mb-4 relative">
            {activeModeModal === "POWIADOMIENIA" && (
              <DialogClose asChild>
                <button className="p-2 -ml-2 text-(--fontColor) hover:text-slate-300 transition-colors focus:outline-none">
                  <X size={26} strokeWidth={2} />
                </button>
              </DialogClose>
            )}

            {activeModeModal === "USTAWIENIA" && (
              <button
                className="p-2 -ml-2 text-(--fontColor) hover:text-slate-300 transition-colors focus:outline-none"
                onClick={() => setActiveModeModal("POWIADOMIENIA")}
              >
                <ArrowLeftIcon />
              </button>
            )}
            <DialogTitle className="text-2xl font-bold absolute left-1/2 -translate-x-1/2 tracking-wide">
              Powiadomienia
            </DialogTitle>
            {activeModeModal === "POWIADOMIENIA" && (
              <button
                className="p-2 -ml-2 text-(--fontColor) hover:text-slate-300 transition-colors focus:outline-none"
                onClick={() => setActiveModeModal("USTAWIENIA")}
              >
                <Settings />
              </button>
            )}
          </div>

          <div className="mt-4">
            {activeModeModal === "POWIADOMIENIA" && (
              <span>AAAAAAAAAAAAAAAAAA</span>
            )}

            {activeModeModal === "USTAWIENIA" && <span>BBBBBBBBBB</span>}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
