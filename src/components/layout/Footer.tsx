import { Link } from "react-router-dom";
import Logo from "../brand/Logo";
import BrandMark from "../brand/BrandMark";
import { socials } from "../brand/SocialIcons";

const columns = [
  { title: "Company", links: [["About", "/about"], ["Team", "/about"], ["Careers", "/about"]] },
  { title: "Products", links: [["Signals", "/services"], ["Courses", "/services"], ["Community", "/services"]] },
  { title: "Resources", links: [["Insights", "/insights"], ["FAQ", "/pricing"], ["Support", "/contact"]] },
  { title: "Legal", links: [["Terms", "/contact"], ["Privacy", "/contact"], ["Disclaimer", "/contact"]] },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--border-subtle)] bg-bg-secondary/40 px-5 pt-16 pb-8 sm:px-8">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
          <div className="col-span-2">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-text-secondary">
              Where Markets Meet Mastery. Premium trading signals, expert analysis, and a community
              of winners — founded by Ikbal Malik.
            </p>
            <div className="mt-5 flex gap-3">
              {socials.map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-visible)] text-text-secondary transition-all hover:border-gold hover:text-gold"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 text-xs font-semibold tracking-[0.2em] text-text-primary uppercase">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map(([label, path]) => (
                  <li key={label}>
                    <Link
                      to={path}
                      className="text-sm text-text-secondary transition-colors hover:text-gold"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-[var(--border-subtle)] bg-bg-primary/40 p-4">
          <p className="text-center text-xs leading-relaxed text-text-tertiary">
            <span className="font-semibold text-text-secondary">Disclaimer:</span> Trading in
            financial markets involves substantial risk. Past performance is not indicative of future
            results. SB Tradex provides educational content and is not a SEBI-registered investment
            advisor. Please trade responsibly.
          </p>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 sm:flex-row">
          <div className="flex items-center gap-3">
            <BrandMark size={32} />
            <span className="text-xs text-text-tertiary">© 2024 IKTAJ Group. All rights reserved.</span>
          </div>
          <span className="text-xs text-text-tertiary">Made with discipline, not luck.</span>
        </div>
      </div>
    </footer>
  );
}
