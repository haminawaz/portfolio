import type { Metadata, Viewport } from "next";
import portfolioData from "../../portfolio-data.json";
import Navbar from "../components/Navbar";
import Contact from "../components/sections/Contact";
import Experience from "../components/sections/Experience";
import Footer from "../components/sections/Footer";
import Hero from "../components/sections/Hero";
import Projects from "../components/sections/Projects";
import Skills from "../components/sections/Skills";
import TechMarquee from "../components/sections/TechMarquee";

export const metadata: Metadata = {
  title: `${portfolioData.name} - ${portfolioData.title} Portfolio`,
  description: portfolioData.summary,
  authors: [{ name: portfolioData.name }],
  keywords: [
    "Full-Stack Developer",
    "Next.js Developer",
    "React Developer",
    "Node.js Developer",
    "TypeScript",
    "Web Development",
    "Portfolio",
    portfolioData.name,
  ],
  openGraph: {
    title: `${portfolioData.name} - ${portfolioData.title}`,
    description: portfolioData.summary,
    type: "website",
    url: "https://hamid-nawaz.vercel.app/",
    siteName: portfolioData.name,
    images: [
      {
        url: "/profile-photo.jpg",
        width: 1200,
        height: 630,
        alt: `${portfolioData.name} Full-Stack Developer Portfolio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolioData.name} - ${portfolioData.title}`,
    description: portfolioData.summary,
    images: ["/profile-photo.jpg"],
    creator: "@yourtwitterhandle",
  },
  robots: "index, follow",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

/** Earliest four-digit year found in the experience periods, e.g. "2023 - Present". */
function careerStartYear(periods: string[]) {
  const years = periods
    .map((period) => Number(period.match(/\d{4}/)?.[0]))
    .filter((year) => Number.isFinite(year) && year > 0);
  return years.length ? Math.min(...years) : undefined;
}

export default function Home() {
  const { name, title, skills, experience, projects, socialLinks } = portfolioData;

  const technologies = Array.from(
    new Set(Object.values(skills).flatMap((group) => group.map((skill) => skill.name))),
  );

  const startYear = careerStartYear(experience.map((exp) => exp.period));
  const yearsOfExperience = startYear ? new Date().getFullYear() - startYear : 0;

  const stats = [
    ...(yearsOfExperience > 0
      ? [{ value: yearsOfExperience, suffix: "+", label: "Years of experience" }]
      : []),
    { value: projects.length, label: "Featured projects" },
    { value: technologies.length, label: "Technologies" },
  ];

  const githubUrl = socialLinks.find((social) => social.platform === "github")?.url;

  return (
    <>
      <Navbar />
      <main id="main" className="w-full">
        <Hero
          name={name}
          title={title}
          socialLinks={socialLinks}
          stats={stats}
          currentRole={experience[0]}
        />
        <TechMarquee technologies={technologies} />
        <Skills skills={skills} />
        <Experience experience={experience} />
        <Projects projects={projects} moreProjectsUrl={githubUrl} />
        <Contact socialLinks={socialLinks} />
      </main>
      <Footer name={name} socialLinks={socialLinks} />
    </>
  );
}
