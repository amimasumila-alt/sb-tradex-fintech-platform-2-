import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff, Loader2, Check } from "lucide-react";
import AuthPanel from "../components/auth/AuthPanel";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormState {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirm: string;
  agree: boolean;
  risk: boolean;
}

export default function Register() {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
    agree: false,
    risk: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const set = (k: keyof FormState, v: string | boolean) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (form.name.trim().length < 2) errs.name = "Enter your full name";
    if (!emailRe.test(form.email)) errs.email = "Enter a valid email";
    if (!/^\d{10}$/.test(form.phone.replace(/\D/g, "")) ) errs.phone = "Enter a valid 10-digit number";
    if (form.password.length < 6) errs.password = "Min 6 characters";
    if (form.confirm !== form.password) errs.confirm = "Passwords don't match";
    if (!form.agree) errs.agree = "You must accept the terms";
    if (!form.risk) errs.risk = "You must acknowledge trading risk";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setLoading(true);
    setTimeout(() => navigate("/dashboard"), 1100);
  };

  return (
    <AuthPanel>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <h1 className="font-display text-3xl font-bold text-text-primary">Join SB Tradex</h1>
        <p className="mt-2 text-sm text-text-secondary">Create your account and start trading smarter.</p>

        <form onSubmit={submit} className="mt-7 space-y-4">
          <Input id="name" label="Full Name" placeholder="Your name" value={form.name} onChange={(e) => set("name", e.target.value)} error={errors.name} />
          <Input id="email" label="Email" type="email" placeholder="you@example.com" value={form.email} onChange={(e) => set("email", e.target.value)} error={errors.email} />
          <Input id="phone" label="Phone Number" placeholder="98765 43210" value={form.phone} onChange={(e) => set("phone", e.target.value)} error={errors.phone} />
          <div className="relative">
            <Input id="password" label="Password" type={show ? "text" : "password"} placeholder="••••••••" value={form.password} onChange={(e) => set("password", e.target.value)} error={errors.password} />
            <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-3 top-[34px] text-text-tertiary hover:text-text-primary" aria-label="Toggle password">
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          <Input id="confirm" label="Confirm Password" type={show ? "text" : "password"} placeholder="••••••••" value={form.confirm} onChange={(e) => set("confirm", e.target.value)} error={errors.confirm} />

          <div className="space-y-2.5 pt-1">
            <Checkbox checked={form.agree} onChange={(v) => set("agree", v)} error={errors.agree} label="I agree to the Terms & Conditions" />
            <Checkbox checked={form.risk} onChange={(v) => set("risk", v)} error={errors.risk} label="I understand that trading involves risk" />
          </div>

          <Button type="submit" variant="primary" fullWidth disabled={loading} className="py-3.5">
            {loading ? <Loader2 size={18} className="animate-spin" /> : "Create Account"}
          </Button>
        </form>

        <p className="mt-7 text-center text-sm text-text-secondary">
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-gold hover:text-gold-light">Sign In →</Link>
        </p>
      </motion.div>
    </AuthPanel>
  );
}

function Checkbox({ checked, onChange, label, error }: { checked: boolean; onChange: (v: boolean) => void; label: string; error?: string }) {
  return (
    <div>
      <label className="flex cursor-pointer items-start gap-2.5 text-sm text-text-secondary">
        <button
          type="button"
          onClick={() => onChange(!checked)}
          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${checked ? "border-gold bg-gold text-bg-primary" : "border-[var(--border-visible)]"}`}
        >
          {checked && <Check size={12} strokeWidth={3} />}
        </button>
        {label}
      </label>
      {error && <p className="ml-6 mt-1 text-xs text-loss">{error}</p>}
    </div>
  );
}
