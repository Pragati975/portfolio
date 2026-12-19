import { ArrowLeft, Download, Mail, Phone, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import resumeAsset from "@/assets/pragati-gouda-resume.pdf.asset.json";
import { LINKS } from "@/lib/portfolio-data";
import { contactSchema, type ContactErrors, type ContactField } from "@/lib/contact-validation";
import { Footer } from "@/components/site/Contact";
import { Nav } from "@/components/site/Nav";
import { CustomCursor } from "@/components/site/CustomCursor";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { DisplayLines, SectionLabel } from "@/components/site/primitives";
import { Button } from "@/components/ui/button";

const TITLE = "Contact Pragati Rani Gouda — Android Developer";
const DESC = "Contact Pragati Rani Gouda about Android development, internships, collaborations and engineering projects.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const navigate = useNavigate();
  const [errors, setErrors] = useState<ContactErrors>({});

  const validateField = (field: ContactField, value: string) => {
    const parsed = contactSchema.shape[field].safeParse(value);
    setErrors((current) => ({ ...current, [field]: parsed.success ? undefined : parsed.error.issues[0]?.message }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const parsed = contactSchema.safeParse({
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      message: String(form.get("message") ?? ""),
    });
    if (!parsed.success) {
      const nextErrors: ContactErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if ((field === "name" || field === "email" || field === "message") && !nextErrors[field]) {
          nextErrors[field] = issue.message;
        }
      }
      setErrors(nextErrors);
      const firstInvalid = Object.keys(nextErrors)[0];
      if (firstInvalid) requestAnimationFrame(() => document.getElementById(`contact-${firstInvalid}`)?.focus());
      return;
    }

    const { name, email, message } = parsed.data;
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${LINKS.email.replace("mailto:", "")}?subject=${subject}&body=${body}`;
    void navigate({ to: "/thank-you" });
  };

  return (
    <>
      <SmoothScroll />
      <CustomCursor />
      <Nav />
      <main className="mx-auto max-w-[1200px] px-5 pb-24 pt-36 sm:px-8">
        <Link to="/" hash="about" className="inline-flex items-center gap-2 label-mono text-muted-foreground hover:text-primary">
          <ArrowLeft className="h-3.5 w-3.5" /> BACK TO PORTFOLIO
        </Link>
        <div className="mt-12 grid gap-16 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionLabel>CONTACT / 001</SectionLabel>
            <DisplayLines lines={["LET'S TALK", "ABOUT THE WORK"]} className="mt-8 text-[clamp(3rem,8vw,7rem)]" />
            <p className="mt-8 max-w-md text-lg leading-relaxed text-muted-foreground">
              I’m Pragati Rani Gouda, a Computer Science Engineering student focused on Android development with Kotlin and Jetpack Compose, while strengthening DSA and software engineering fundamentals.
            </p>
            <div className="mt-10 space-y-4 label-mono text-[10px]">
              <a href="tel:+919348644006" className="flex items-center gap-3 text-muted-foreground hover:text-primary"><Phone className="h-4 w-4 text-primary" /> +91 93486 44006</a>
              <a href={LINKS.email} className="flex items-center gap-3 text-muted-foreground hover:text-primary"><Mail className="h-4 w-4 text-primary" /> pragatigouda44@gmail.com</a>
              <a href={resumeAsset.url} download className="inline-flex items-center gap-2 border-t border-border pt-5 text-primary hover:text-foreground"><Download className="h-4 w-4" /> DOWNLOAD RESUME</a>
            </div>
          </div>

          <form noValidate onSubmit={handleSubmit} className="border-t border-border pt-6" aria-label="Contact enquiry form">
            <SectionLabel>ENQUIRY FORM</SectionLabel>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground">
              Email sending is not yet connected. Share a little context and your email app will open a prepared enquiry addressed to Pragati.
            </p>
            <p className="mt-4 border-l border-primary pl-4 label-mono text-[9px] leading-relaxed text-primary">
              EMAIL NOT YET CONNECTED / MAILTO FALLBACK ACTIVE
            </p>
            <div className="mt-10 space-y-7">
              <label className="block" htmlFor="contact-name">
                <span className="label-mono text-[10px] text-muted-foreground">YOUR NAME</span>
                <input id="contact-name" required name="name" autoComplete="name" maxLength={80} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "contact-name-error" : undefined} onBlur={(event) => validateField("name", event.currentTarget.value)} onChange={(event) => { if (errors.name) validateField("name", event.currentTarget.value); }} className="mt-2 w-full border-b border-border bg-transparent py-3 text-foreground outline-none focus:border-primary aria-[invalid=true]:border-destructive" />
                {errors.name && <span id="contact-name-error" role="alert" className="mt-2 block text-sm text-destructive">{errors.name}</span>}
              </label>
              <label className="block" htmlFor="contact-email">
                <span className="label-mono text-[10px] text-muted-foreground">YOUR EMAIL</span>
                <input id="contact-email" required type="email" name="email" autoComplete="email" maxLength={254} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined} onBlur={(event) => validateField("email", event.currentTarget.value)} onChange={(event) => { if (errors.email) validateField("email", event.currentTarget.value); }} className="mt-2 w-full border-b border-border bg-transparent py-3 text-foreground outline-none focus:border-primary aria-[invalid=true]:border-destructive" />
                {errors.email && <span id="contact-email-error" role="alert" className="mt-2 block text-sm text-destructive">{errors.email}</span>}
              </label>
              <label className="block" htmlFor="contact-message">
                <span className="label-mono text-[10px] text-muted-foreground">MESSAGE</span>
                <textarea id="contact-message" required name="message" rows={5} maxLength={2000} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "contact-message-error" : undefined} onBlur={(event) => validateField("message", event.currentTarget.value)} onChange={(event) => { if (errors.message) validateField("message", event.currentTarget.value); }} className="mt-2 w-full resize-y border-b border-border bg-transparent py-3 text-foreground outline-none focus:border-primary aria-[invalid=true]:border-destructive" />
                {errors.message && <span id="contact-message-error" role="alert" className="mt-2 block text-sm text-destructive">{errors.message}</span>}
              </label>
            </div>
            <Button type="submit" className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 label-mono text-primary-foreground hover:glow-primary"><Send className="h-4 w-4" /> OPEN EMAIL APP</Button>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}