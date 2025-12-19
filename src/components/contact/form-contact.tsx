import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import FormFieldLayout from "@/components/ui/form-field-layout";
import { useTranslationsFromUrl } from "@/i18n/translations";

export default function FormContact() {
  const t = useTranslationsFromUrl(new URL(window.location.href));

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const subject = (formData.get("subject") as string) || "(No Subject)";
    const message = (formData.get("message") as string) || "No Message)";

    const emailParts = ["info", "es", "resano"];
    const targetEmail = `${emailParts[0]}@${emailParts[2]}.${emailParts[1]}`;

    const mailtoUrl = `mailto:${targetEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;

    const link = document.createElement("a");
    link.href = mailtoUrl;
    link.click();
  };

  return (
    <form className="flex flex-col gap-3 max-w-xl mx-auto w-full" onSubmit={handleSubmit}>
      <FormFieldLayout>
        <Label htmlFor="subject">{t("contact", "subject")}</Label>
        <Input id="subject" name="subject" />
      </FormFieldLayout>
      <FormFieldLayout>
        <Label htmlFor="message">{t("contact", "message")}</Label>
        <Textarea id="message" name="message" />
      </FormFieldLayout>
      <Button className="max-w-30 w-full self-end" type="submit">
        {t("contact", "send")}
      </Button>
    </form>
  );
}
