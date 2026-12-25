import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { AlertCircle, CheckCircle2, Github, Linkedin, Loader2, Mail, MapPin, Phone, Send, User } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactInput } from "@/lib/contact";
import { sendContactMessage } from "@/lib/contact.functions";
import { profile } from "@/lib/portfolio-data";
import { Reveal, Section, SectionHeading } from "./primitives";

const details = [
  { icon: User, label: "Name", value: "Jangam Ramesh", href: null },
  { icon: Phone, label: "Phone", value: profile.phone, href: profile.phoneHref },
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: MapPin, label: "Location", value: profile.location, href: null },
  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/jangam-ramesh-435278365", href: profile.linkedin },
  ...(profile.github ? [{ icon: Github, label: "GitHub", value: profile.github.replace(/^https?:\/\//, ""), href: profile.github }] : []),
];

function Field({ id, label, error, children }: { id: string; label: string; error: string | undefined; children: React.ReactNode }) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-xs text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function Contact() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const send = useServerFn(sendContactMessage);
  const mutation = useMutation({ mutationFn: (values: ContactInput) => send({ data: values }) });

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "", trap: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    setStatus("idle");
    try {
      const result = await mutation.mutateAsync(values);
      if (!result.ok) throw new Error("not saved");
      setStatus("success");
      toast.success("Message sent", { description: "Thank you for reaching out." });
      reset();
    } catch {
      setStatus("error");
      toast.error("Your message could not be sent");
    }
  });

  const mailtoFallback = () => {
    const v = getValues();
    return `mailto:${profile.email}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(
      `${v.message}\n\n${v.name}\n${v.email}`,
    )}`;
  };

  const inputCls = "h-11 border-input bg-surface/70 focus-visible:ring-2 focus-visible:ring-cyan";

  return (
    <Section id="contact">
      <SectionHeading
        eyebrow="Get in touch"
        title="Let's Connect"
        description="I am actively looking for Data Analyst opportunities and would love to connect with recruiters, professionals, and organizations. Feel free to contact me for opportunities, collaborations, or professional discussions."
      />
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <ul className="grid gap-3">
            {details.map((d) => {
              const body = (
                <>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-cyan">
                    <d.icon className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[11px] uppercase tracking-widest text-muted-foreground">{d.label}</span>
                    <span className="block break-words text-sm font-medium">{d.value}</span>
                  </span>
                </>
              );
              return (
                <li key={d.label}>
                  {d.href ? (
                    <a
                      href={d.href}
                      {...(d.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="glass glass-hover flex items-center gap-4 rounded-xl p-4"
                    >
                      {body}
                    </a>
                  ) : (
                    <div className="glass flex items-center gap-4 rounded-xl p-4">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild variant="hero" size="pill">
              <a href={`mailto:${profile.email}`}>
                <Mail /> Email Me Directly
              </a>
            </Button>
            <Button asChild variant="glass" size="pill">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin /> Connect on LinkedIn
              </a>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} noValidate className="glass grid gap-5 rounded-2xl p-6 sm:p-8" aria-label="Contact form">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="name" label="Full Name" error={errors.name?.message}>
                <Input id="name" autoComplete="name" maxLength={100} aria-invalid={!!errors.name} className={inputCls} {...register("name")} />
              </Field>
              <Field id="email" label="Email Address" error={errors.email?.message}>
                <Input id="email" type="email" autoComplete="email" maxLength={255} aria-invalid={!!errors.email} className={inputCls} {...register("email")} />
              </Field>
            </div>
            <Field id="subject" label="Subject" error={errors.subject?.message}>
              <Input id="subject" maxLength={150} aria-invalid={!!errors.subject} className={inputCls} {...register("subject")} />
            </Field>
            <Field id="message" label="Message" error={errors.message?.message}>
              <Textarea id="message" rows={6} maxLength={2000} aria-invalid={!!errors.message} className="border-input bg-surface/70 focus-visible:ring-2 focus-visible:ring-cyan" {...register("message")} />
            </Field>
            <div className="hidden" aria-hidden>
              <label htmlFor="company-website">Leave this field empty</label>
              <input id="company-website" tabIndex={-1} autoComplete="off" {...register("trap")} />
            </div>

            <Button type="submit" variant="hero" size="xl" disabled={mutation.isPending} className="w-full sm:w-auto sm:justify-self-start">
              {mutation.isPending ? <Loader2 className="animate-spin" /> : <Send />}
              {mutation.isPending ? "Sending…" : "Send Message"}
            </Button>

            {status === "success" ? (
              <p role="status" className="flex items-start gap-2.5 rounded-xl border border-cyan/40 bg-cyan/10 p-4 text-sm">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-cyan" />
                Your message was sent. Thank you for reaching out.
              </p>
            ) : null}
            {status === "error" ? (
              <div role="alert" className="flex items-start gap-2.5 rounded-xl border border-destructive/50 bg-destructive/10 p-4 text-sm">
                <AlertCircle className="mt-0.5 size-4 shrink-0 text-destructive" />
                <p>
                  Your message could not be sent. Please try again, or{" "}
                  <a href={mailtoFallback()} className="font-semibold text-cyan underline underline-offset-4">
                    send it by email instead
                  </a>
                  .
                </p>
              </div>
            ) : null}
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
