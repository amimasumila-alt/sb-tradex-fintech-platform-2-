import { AnimatePresence, motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import { navLinks } from "../../lib/constants";
import Logo from "../brand/Logo";
import Button from "../ui/Button";

export default function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const navigate = useNavigate();
  const go = (path: string) => {
    onClose();
    navigate(path);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex flex-col bg-bg-primary/95 backdrop-blur-2xl lg:hidden"
        >
          <div className="flex items-center justify-between px-5 py-4">
            <Logo />
            <button onClick={onClose} aria-label="Close menu" className="text-text-primary">
              <X size={26} />
            </button>
          </div>

          <ul className="flex flex-1 flex-col justify-center gap-2 px-8">
            {navLinks.map((link, i) => (
              <motion.li
                key={link.path}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
              >
                <Link
                  to={link.path}
                  onClick={onClose}
                  className="font-display block py-3 text-3xl font-semibold text-text-primary transition-colors hover:text-gold"
                >
                  {link.name}
                </Link>
              </motion.li>
            ))}
          </ul>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col gap-3 px-8 pb-10"
          >
            <Button variant="secondary" fullWidth onClick={() => go("/login")}>
              Login
            </Button>
            <Button variant="primary" fullWidth onClick={() => go("/register")}>
              Get Started
            </Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
