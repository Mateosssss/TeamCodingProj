import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div className={cn("flex flex-col", className)} {...props}>
      <Card className="bg-transparent border-none shadow-none px-4 text-(--fontcolor)">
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
              <div className="flex gap-2 ">
                <Checkbox className="mt-1" /> <p> Zapamiętaj mnie </p>
              </div>
              <Field>
                <Button type="submit">ZALOGUJ SIĘ</Button>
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
