import {
  CircleUserRoundIcon,
  Globe,
  CircleQuestionMark,
  MessageSquareText,
  CloudIcon,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

import { AccountModal } from "@/components/features/AccountModal";
import { LanguageModal } from "@/components/features/LanguageModal";
import { NotificationModal } from "@/components/features/NotificationModal";
import { AboutAppModal } from "@/components/features/AboutAppModal";
import { HelpModal } from "@/components/features/HelpModal";

const settingBox = [
  {
    title: "Konto",
    icon: CircleUserRoundIcon,
    modal: AccountModal,
  },
  {
    title: "Powiadomienia",
    icon: MessageSquareText,
    modal: NotificationModal,
  },
  {
    title: "Język",
    icon: Globe,
    modal: LanguageModal,
  },
  {
    title: "O Apliakcji",
    icon: CloudIcon,
    modal: AboutAppModal,
  },
  {
    title: "Pomoc",
    icon: CircleQuestionMark,
    modal: HelpModal,
  },
];

function SettingsPage() {
  const [openModal, setOpenModal] = useState<string | null>(null);

  const handleClose = () => setOpenModal(null);

  return (
    <>
      <div className="flex flex-col bg-(--blueLight)/5 border rounded-2xl border-white/20 drop-shadow">
        {settingBox.map((item) => (
          <button
            className="bg-(--acent)/30 border-0 text-(--fontColor) h-[61px] flex flex-col justify-center rounded-[24px] m-4 first:mt-16 last:mb-16 transition-all duration-200 hover:bg-(--acent)/50 hover:ring-2 hover:ring-(--acent) "
            onClick={() => setOpenModal(item.title)}
          >
            {/* w-[1330px]*/}
            <div className="flex justify-between items-center">
              <div className="p-3 rounded-2xl flex items-center justify-center">
                <item.icon size={24} className="text-white" />
                <span className=" p-2">{item.title}</span>
              </div>
              <div className="">
                <ChevronRight />
              </div>
            </div>
          </button>
        ))}
      </div>

      <AccountModal isOpen={openModal === "Konto"} onClose={handleClose} />
      <NotificationModal
        isOpen={openModal === "Powiadomienia"}
        onOpenChange={(open) => !open && handleClose()}
      />
      <LanguageModal
        isOpen={openModal === "Język"}
        onOpenChange={(open) => !open && handleClose()}
      />
      <AboutAppModal
        isOpen={openModal === "O Apliakcji"}
        onOpenChange={(open) => !open && handleClose()}
      />
      <HelpModal
        isOpen={openModal === "Pomoc"}
        onOpenChange={(open) => !open && handleClose()}
      />
    </>
  );
}

export default SettingsPage;
