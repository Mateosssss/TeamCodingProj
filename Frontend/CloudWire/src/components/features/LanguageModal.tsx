import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { X, Globe, Check } from "lucide-react";
import FlagaPl from "@/assets/poland-flag-icon.svg";
import FlagaEng from "@/assets/united-states-flag-icon.svg";
import { useState } from "react";

interface LanguageModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

const langBox = [
  { id: "pl", label: "Polski", icon: FlagaPl },
  { id: "eng", label: "Angielski (English US)", icon: FlagaEng },
];

export function LanguageModal({ isOpen, onOpenChange }: LanguageModalProps) {
  const [selectedLang, setSelectedLang] = useState("pl");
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
            Język
          </DialogTitle>
        </div>

        <div className="flex flex-col justify-center items-center">
          <div className="flex flex-col justify-center items-center ">
            <Globe size={80} />
            <span>Wybierz Język</span>
            <span className="text-[16px] text-(--blueLight)">
              Wybór preferowanego języka
            </span>
          </div>
          <div className="flex flex-col justify-center items-center gap-4 mt-4">
            {langBox.map((lang) => (
              <button
                key={lang.id}
                onClick={() => setSelectedLang(lang.id)}
                className="flex items-center justify-between p-4 bg-[#1e293b] rounded-full w-[439px] group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full overflow-hidden border border-slate-700">
                    <img src={lang.icon} alt="logo" className="w-fit" />
                  </div>
                  <span className="text-white font-medium">{lang.label}</span>
                </div>
                <div
                  className={`w-6 h-6 border-2 rounded-md flex
                    items-center justify-center transition-all ${
                      selectedLang === lang.id
                        ? "bg-(--acent) border-(--acent)"
                        : "border-slate-500"
                    }`}
                >
                  {selectedLang === lang.id && (
                    <Check size={16} className="text-white" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
