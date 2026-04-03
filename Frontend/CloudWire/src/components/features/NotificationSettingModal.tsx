import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ArrowLeftIcon } from "lucide-react";
import { Button } from "../ui/button";

interface NotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NotificationSettingModal({
  isOpen,
  onClose,
}: NotificationModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="bg-[#0f172a] border-0 text-(--fontColor) p-6 rounded-[24px] [&>button]:hidden shadow-2xl">
        <div className="flex items-center justify-between mb-4 relative">
          <DialogClose asChild>
            <button className="p-2 -ml-2 text-(--fontColor) hover:text-slate-300 transition-colors focus:outline-none">
              <ArrowLeftIcon size={26} strokeWidth={2} />
            </button>
          </DialogClose>

          <DialogTitle className="text-2xl font-bold absolute left-1/2 -translate-x-1/2 tracking-wide">
            Powiadomienia
          </DialogTitle>
        </div>
        <div className="flex flex-col">
          <span className="border-b border-(#D9D9D9)">
            W tej sekcji możesz zarządzać powiadomieniami. Będziemy wysyłać
            powiadomienia związane z bezpieczeństwem lub kontaktować się z Tobą
            w sprawach dotyczących Twojego konta
          </span>
          <div className="flex">
            <Card>
              <CardContent>
                <span>Otrzymasz cos</span>C
              </CardContent>
            </Card>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
