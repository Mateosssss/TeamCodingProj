import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div className={cn("flex flex-col", className)} {...props}>
      <Card className="bg-transparent border-none shadow-none px-4">
        <CardContent>
          <form>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="adres@gmail.com"
                  required
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Hasło</FieldLabel>
                </div>
                <Input
                  id="password"
                  type="password"
                  required
                  placeholder="•••••••••••"
                />
              </Field>
              <Field>
                <Button type="submit">ZALOGUJ SIĘ</Button>
                <FieldDescription className="text-center font-bold">
                  Nie pamiętasz hasła?
                </FieldDescription>
                <FieldDescription className="text-center">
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
