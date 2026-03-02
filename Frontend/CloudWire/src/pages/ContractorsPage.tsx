import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { SlidersHorizontal, SearchIcon } from "lucide-react";

const projects = [];

function ContractorsPage() {
  return (
    <>
      <div className="p-4 ml-12 ">
        <div className="flex flex-col">
          <span className="text-[40px]">Panel Wykonwacy</span>
          <div className="w-[770px] h-18.75 mt-4 ">
            <InputGroup className="bg-(--acent)/30 border-0 h-[70px] w-[1400px]">
              <InputGroupInput
                className="text-[16px]"
                placeholder="Szukaj projektów"
              />
              <InputGroupAddon>
                <SearchIcon size={32} className="text-(--fontColor) ml-2" />
              </InputGroupAddon>
              <InputGroupAddon align="inline-end">
                <button>
                  <SlidersHorizontal
                    // size={32}
                    className="text-(--fontColor) mr-2  "
                  />
                </button>
              </InputGroupAddon>
            </InputGroup>
          </div>
        </div>
      </div>
    </>
  );
}

export default ContractorsPage;
