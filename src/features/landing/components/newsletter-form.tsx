"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Icon } from "@/components/ui/icon";
import { useValidationMessage } from "@/hooks/use-validation-message";
import { code } from "@/lib/validation/codes";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const schema = z.object({ email: z.string().trim().email(code("emailInvalid")) });
type NewsletterValues = z.infer<typeof schema>;

export function NewsletterForm() {
  const t = useTranslations("navigation.public.footer.newsletter");
  const validation = useValidationMessage();
  const { register, handleSubmit, reset, formState } = useForm<NewsletterValues>({ resolver: zodResolver(schema), defaultValues: { email: "" } });

  // Newsletter signup has no backend yet. The boundary lives here so a service can be dropped in.
  const onSubmit = () => {
    reset();
    toast(t("thanks"));
  };
  const error = validation(formState.errors.email?.message);

  return (
    <form className="pf-nl flex flex-col gap-2" noValidate onSubmit={handleSubmit(onSubmit)}>
      <label className="t text-base font-semibold" htmlFor="nlmail">
        {t("title")}
      </label>
      <div className="row flex gap-2 max-md:flex-col">
        <Input
          id="nlmail"
          type="email"
          placeholder={t("placeholder")}
          dir="ltr"
          autoComplete="email"
          leading={<Icon name="mail" />}
          wrapperClassName="border-sidebar-muted-foreground/25 h-11.5 min-w-0 flex-1 rounded-field bg-sidebar-deep text-sidebar-muted-foreground max-md:flex-none [&_input]:text-sidebar-foreground [&_input]:placeholder:text-sidebar-muted-foreground"
          aria-invalid={error ? true : undefined}
          {...register("email")}
        />
        <Button variant="primary" type="submit" className="h-11.5 px-4 max-md:w-full">
          {t("subscribe")}
        </Button>
      </div>
      {error ? (
        <div className="help-err mt-0 flex items-center gap-2 text-sm text-danger-text" role="alert">
          <Icon name="alert" />
          {error}
        </div>
      ) : null}
    </form>
  );
}
