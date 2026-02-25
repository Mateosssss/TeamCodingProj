import { LoginForm } from "@/components/login-form";
import Logo from "../assets/Logo.png";
import { useNavigate } from "react-router";


function LoginPage() {

  const navigate = useNavigate();

  return (
    <div className="h-screen flex items-center justify-center">
      <div className="flex justify-center items-center w-[833px] h-[440px] 2xl:w-[1250px] 2xl:h-[660px] border bg-[#B3CFE5]/5 border-white/20 rounded-[24px] gap-2 2xl:gap-8 shadow-2xl">
        <div className="max-w-70% w-full m-auto">
          <div className="flex flex-col justify-center items-center 2xl:gap-2">
            <img src={Logo} alt="logo" className="w-fit 2xl:scale-125 2xl:mb-4" />
            <span className="font-bold text-[32px] 2xl:text-[50px]">Welcome to CloudWire</span>
            <span className="text-[#B3CFE5] text-wrap text-center w-64 2xl:w-96 2xl:text-[22px]">
              Zaloguj się, aby kontynuować dokumentację projektu
            </span>
          </div>
        </div>
        <LoginForm className="w-full [&_input]:bg-[#4A7FA7]/30 [&_input]:border-none 2xl:[&_input]:h-[60px] 2xl:[&_input]:text-[20px] 2xl:[&_label]:text-[20px] 2xl:[&_button]:h-[60px] 2xl:[&_button]:text-[20px]" onSubmit={() => navigate("/documentation")} />
      </div>
    </div>
  );
}

export default LoginPage;
 