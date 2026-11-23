import { ArrowUpRight, Send } from "lucide-react";
import AnimatedContent from "../reactbits/AnimatedContent";
import SectionHeading from "../SectionHeading";
import { SOCIAL_META, socialHandle, type SocialLink } from "../SocialButton";
import Surface from "../Surface";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";

function Field({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-foreground">
        {label}
      </label>
      {children}
    </div>
  );
}

export default function Contact({ socialLinks }: { socialLinks: SocialLink[] }) {
  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            index="04"
            eyebrow="Contact"
            title={
              <>
                Let&apos;s Discuss Your <span className="text-emerald-500">Project</span>
              </>
            }
            description="Let's make something new, different and more meaningful or make things more visual or conceptual"
          />

          <AnimatedContent distance={24} delay={0.1}>
            <ul className="mt-10 space-y-3">
              {socialLinks.map((social) => {
                const meta = SOCIAL_META[social.platform];
                if (!meta) return null;
                const Icon = meta.icon;
                return (
                  <li key={social.platform}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors duration-200 hover:border-emerald-500/40 hover:bg-emerald-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                    >
                      <span className="flex items-center gap-3.5">
                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-slate-100 text-foreground transition-colors duration-200 group-hover:bg-emerald-500 group-hover:text-white">
                          <Icon className="h-[18px] w-[18px]" />
                        </span>
                        <span>
                          <span className="block text-sm font-semibold text-foreground">{meta.label}</span>
                          <span className="block text-sm text-muted-foreground">
                            {socialHandle(social.url)}
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-[color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-600" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </AnimatedContent>
        </div>

        <AnimatedContent distance={40}>
          <Surface className="p-6 sm:p-8 md:p-10">
            <form className="space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <Field id="contact-name" label="Name">
                  <Input id="contact-name" placeholder="Your name" autoComplete="name" required />
                </Field>
                <Field id="contact-email" label="Email">
                  <Input
                    id="contact-email"
                    type="email"
                    placeholder="Your email"
                    autoComplete="email"
                    required
                  />
                </Field>
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                <Field id="contact-website" label="Website">
                  <Input id="contact-website" placeholder="Your website" autoComplete="url" />
                </Field>
                <Field id="contact-budget" label="Budget">
                  <Input id="contact-budget" placeholder="Your budget" />
                </Field>
              </div>
              <Field id="contact-message" label="Message">
                <Textarea id="contact-message" placeholder="Your message" rows={5} required />
              </Field>
              <Button
                type="submit"
                className="group h-12 w-full rounded-full bg-emerald-500 px-8 text-[15px] font-semibold text-white shadow-brand hover:bg-emerald-600 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 active:scale-[0.98]"
              >
                Send message
                <Send className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </Button>
            </form>
          </Surface>
        </AnimatedContent>
      </div>
    </section>
  );
}
