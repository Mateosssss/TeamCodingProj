import { LoginForm } from "@/components/login-form";
import Logo from "../assets/Logo.png";

function LoginPage() {
  return (
    <div className="h-screen flex items-center justify-center">
      <div className="flex justify-center items-center w-[833px] h-[440px] border bg-[#B3CFE5]/5 border-white/20 rounded-[24px] gap-2 shadow-2xl">
        <div className="max-w-70% w-full m-auto">
          <div className="flex flex-col justify-center items-center">
            <img src={Logo} alt="logo" className="w-fit" />
            <span className="font-bold text-[32px]">Welcome to CloudWire</span>
            <span className="text-[#B3CFE5] text-wrap text-center w-64">
              Zaloguj się, aby kontynuować dokumentację projektu
            </span>
          </div>
        </div>
        <LoginForm className="w-full [&_input:not([data-slot=input-group-control])]:bg-[#4A7FA7]/30 [&_input:not([data-slot=input-group-control])]:border-none [&_[data-slot=input-group]]:bg-[#4A7FA7]/30 [&_[data-slot=input-group]]:border-none" />
      </div>
    </div>
  );
}

export default LoginPage;
 