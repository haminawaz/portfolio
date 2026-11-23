import { ArrowRight } from "lucide-react";
import AnimatedContent from "../reactbits/AnimatedContent";
import BlurText from "../reactbits/BlurText";
import CountUp from "../reactbits/CountUp";
import DotGrid from "../reactbits/DotGrid";
import Magnet from "../reactbits/Magnet";
import ShinyText from "../reactbits/ShinyText";
import TiltedCard, { TiltedCardLayer } from "../reactbits/TiltedCard";
import SocialButton from "../SocialButton";
import type { SocialLink } from "../SocialButton";

interface Stat {
  value: number;
  suffix?: string;
  label: string;
}

interface HeroProps {
  name: string;
  title: string;
  socialLinks: SocialLink[];
  stats: Stat[];
  currentRole?: { title: string; company: string; period: string };
}

export default function Hero({ name, title, socialLinks, stats, currentRole }: HeroProps) {
  return (
    <section id="hero" className="relative isolate overflow-hidden">
      {/* Ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="mask-fade-radial absolute inset-0 opacity-80">
          <DotGrid
            dotSize={4}
            gap={24}
            baseColor="#e2e8f0"
            activeColor="#10b981"
            proximity={130}
            swell={0.6}
            glow={0.3}
            clickShock={false}
          />
        </div>
        <div className="absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-emerald-400/15 blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
      </div>

      <div className="container grid min-h-[100dvh] items-center gap-16 pb-20 pt-32 md:grid-cols-[1.15fr_0.85fr] lg:gap-20">
        <div>
          <AnimatedContent trigger="mount" distance={16} duration={0.7}>
            <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/20 bg-white/80 px-4 py-1.5 text-sm font-medium text-emerald-700 shadow-soft backdrop-blur">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Hi, I am
            </p>
          </AnimatedContent>

          <h1 className="text-[clamp(2.75rem,7vw,5.25rem)] font-extrabold leading-[0.98] tracking-[-0.04em]">
            <BlurText
              as="span"
              text={name}
              animateBy="letters"
              direction="bottom"
              delay={45}
              distance={28}
              blur={12}
              trigger="load"
              className="text-emerald-500"
            />
            <span className="mt-2 block">
              <ShinyText
                text={title}
                color="#0f172a"
                shineColor="#10b981"
                speed={3.2}
                delay={2.5}
                shineWidth={28}
              />
            </span>
          </h1>

          <AnimatedContent trigger="mount" delay={0.35} distance={20}>
            <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-muted-foreground md:text-xl">
              I handle the full development lifecycle from{" "}
              <span className="font-semibold text-emerald-600">
                UI and server logic to data storage and handling deployments
              </span>
              .
            </p>
          </AnimatedContent>

          <AnimatedContent
            trigger="mount"
            delay={0.5}
            distance={20}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Magnet padding={60} magnetStrength={5}>
              <a
                href="#portfolio"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-emerald-500 px-6 text-[15px] font-semibold text-white shadow-brand transition-colors duration-200 hover:bg-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 active:scale-[0.98]"
              >
                View projects
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </Magnet>
            <a
              href="#contact"
              className="inline-flex h-12 items-center rounded-full border border-slate-200 bg-white/70 px-6 text-[15px] font-semibold text-foreground backdrop-blur transition-colors duration-200 hover:border-slate-300 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 active:scale-[0.98]"
            >
              Get in touch
            </a>
            <span aria-hidden="true" className="mx-1 hidden h-6 w-px bg-slate-200 sm:block" />
            <div className="flex items-center gap-2">
              {socialLinks.map((social) => (
                <SocialButton key={social.platform} {...social} />
              ))}
            </div>
          </AnimatedContent>

          <AnimatedContent trigger="mount" delay={0.65} distance={20}>
            <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-slate-200/80 pt-8">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1.5">
                  <dt className="order-2 text-sm leading-snug text-muted-foreground">{stat.label}</dt>
                  <dd className="order-1 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                    <CountUp to={stat.value} suffix={stat.suffix} duration={1.6} delay={0.7} />
                  </dd>
                </div>
              ))}
            </dl>
          </AnimatedContent>
        </div>

        <div className="relative mx-auto w-full max-w-[26rem]">
          <div
            aria-hidden="true"
            className="absolute -bottom-5 -right-5 h-32 w-32 rounded-2xl border-4 border-gray-900"
          />
          <div aria-hidden="true" className="absolute -inset-8 -z-10 rounded-[3rem] bg-emerald-500/10 blur-2xl" />
          <div className="relative aspect-square w-full">
            <TiltedCard
              imageSrc="/profile-photo.jpg"
              altText={`Portrait of ${name}`}
              containerHeight="100%"
              containerWidth="100%"
              imageHeight="100%"
              imageWidth="100%"
              radius={24}
              rotateAmplitude={7}
              scaleOnHover={1.02}
              glare={0.2}
              shadow={0.35}
              showTooltip={false}
              flipOnClick={false}
              gyroscope={false}
              style={{ "--tc-shadow-color": "rgba(15, 23, 42, 0.45)" } as React.CSSProperties}
            >
              {currentRole && (
                <TiltedCardLayer depth={40} className="flex items-end p-4">
                  <div className="rounded-2xl border border-white/50 bg-white/85 px-4 py-3 shadow-soft backdrop-blur-md">
                    <p className="text-sm font-semibold text-foreground">{currentRole.title}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {currentRole.company} · {currentRole.period}
                    </p>
                  </div>
                </TiltedCardLayer>
              )}
            </TiltedCard>
          </div>
        </div>
      </div>
    </section>
  );
}
