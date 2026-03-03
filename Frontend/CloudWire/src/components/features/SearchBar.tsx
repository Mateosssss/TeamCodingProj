import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { SearchIcon, SlidersHorizontal } from "lucide-react";

interface SearchBarProps {
  placeholder?: string;
  className?: string;
  showFilters?: boolean;
}

export function SearchBar({
  placeholder = "Szukaj projektów",
  className = "",
  showFilters = true,
}: SearchBarProps) {
  return (
    <InputGroup
      className={`bg-(--acent)/30 border-0 h-14 w-full rounded-xl ${className}`}
    >
      <InputGroupAddon>
        <SearchIcon size={16} className="text-(--fontColor) ml-2 sm:size-8 " />
      </InputGroupAddon>

      <InputGroupInput
        className="text-[16px] outline-none"
        placeholder={placeholder}
      />

      {showFilters && (
        <InputGroupAddon align="inline-end">
          <button className="p-2 hover:bg-black/5 rounded-md transition-colors">
            <SlidersHorizontal className="text-(--fontColor) mr-2" />
          </button>
        </InputGroupAddon>
      )}
    </InputGroup>
  );
}
