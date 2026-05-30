import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu } from "lucide-react";
import { navLinks } from "../../lib/constants";
import Logo from "../brand/Logo";
import Button from "../ui/Button";
import MobileMenu from "./MobileMenu";
import { cn } from "../../utils/cn";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-[var(--border-subtle)] bg-bg-primary/80 backdrop-blur-xl"
            : "bg-transparent"
        )}
      >
        <nav className="mx-auto flex max-w-[1280px] items-center justify-between px-5 py-4 sm:px-8">
          <Link to="/" aria-label="SB Tradex home">
            <Logo />
          </Link>

          <ul className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => {
              const active = pathname === link.path;
              return (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className={cn(
                      "group relative text-sm transition-colors duration-200",
                      active ? "text-text-primary" : "text-text-secondary hover:text-text-primary"
                    )}
                  >
                    {link.name}
                    <span
                      className={cn(
                        "absolute -bottom-1.5 left-0 h-px bg-gold transition-all duration-300",
                        active ? "w-full" : "w-0 group-hover:w-full"
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-4 lg:flex">
            <Link
              to="/login"
              className="text-sm text-text-secondary transition-colors hover:text-text-primary"
            >
              Login
            </Link>
            <Button variant="primary" className="px-5 py-2.5" onClick={() => navigate("/register")}>
              Get Started
            </Button>
          </div>

          <button
            onClick={() => setMenuOpen(true)}
            className="text-text-primary lg:hidden"
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </nav>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
