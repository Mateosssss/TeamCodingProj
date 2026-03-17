import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import useAuth from "@/hooks/useAuth";
import { Eye, EyeOff } from "lucide-react";
import { DeviceType } from "@/types/authType";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const { login, isLoading, error } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login({ email, password, deviceType: DeviceType.Web });
  };

  return (
    <div className={cn("flex flex-col", className)} {...props}>
      <Card className="bg-transparent border-none shadow-none px-4 text-(--fontcolor)">
        <CardContent>
          {error && (
            <div className="text-red-500 text-sm mb-4 font-medium text-center">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="adres@gmail.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Hasło</FieldLabel>
                </div>
                <InputGroup>
                  <InputGroupInput
                    id="password"
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="•••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  ></InputGroupInput>
                  <InputGroupAddon align="inline-end">
                    <button
                      type="button"
                      title={showPassword ? "Ukryj hasło" : "Pokaż hasło"}
                      onClick={() => setShowPassword(!showPassword)}
                      className="focus:outline-none flex items-center p-1"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </InputGroupAddon>
                </InputGroup>
              </Field>
              <div className="flex gap-2 ">
                <Checkbox className="mt-1" /> <p> Zapamiętaj mnie </p>
              </div>
              <Field>
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? "Logowanie..." : "ZALOGUJ SIĘ"}
                </Button>
                <FieldDescription className="text-center font-bold text-(--blueLight)">
                  Nie pamiętasz hasła?
                </FieldDescription>
                <FieldDescription className="text-center text-(--blueLight)">
                  Skontatkuj się z administratorem
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
