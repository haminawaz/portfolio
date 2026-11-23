import { ArrowUp } from "lucide-react";
import BrandMark from "../BrandMark";
import SocialButton, { type SocialLink } from "../SocialButton";

export default function Footer({ name, socialLinks }: { name: string; socialLinks: SocialLink[] }) {
  return (
    <footer className="border-t border-slate-200/80">
      <div className="container flex flex-col items-center justify-between gap-6 py-10 md:flex-row">
        <div className="flex items-center gap-3">
          <BrandMark className="h-7 w-7 text-base shadow-none" />
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {name}. All Rights Reserved.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {socialLinks.map((social) => (
            <SocialButton key={social.platform} {...social} variant="solid" className="h-9 w-9" />
          ))}
          <a
            href="#hero"
            className="ml-3 inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
