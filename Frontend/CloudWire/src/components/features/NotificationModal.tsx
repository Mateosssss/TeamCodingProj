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
import { X } from "lucide-react";
import { Button } from "../ui/button";

interface NotificationModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function NotificationModal({
  isOpen,
  onOpenChange,
}: NotificationModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="bg-[#0f172a] border-0 text-(--fontColor) p-6 rounded-[24px] [&>button]:hidden shadow-2xl">
        <div className="flex items-center justify-between mb-4 relative">
          <DialogClose asChild>
            <button className="p-2 -ml-2 text-(--fontColor) hover:text-slate-300 transition-colors focus:outline-none">
              <X size={26} strokeWidth={2} />
            </button>
          </DialogClose>

          <DialogTitle className="text-2xl font-bold absolute left-1/2 -translate-x-1/2 tracking-wide">
            Powiadomienia
          </DialogTitle>
        </div>
      </DialogContent>
    </Dialog>
  );
}
