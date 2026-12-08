import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth";
import { AuthLayout } from "../components/AuthLayout";
import { Button } from "../components/ui/Button";
import { Field } from "../components/ui/Field";
import { useToast } from "../components/ui/Toast";

const STEP_ONE = ["full_name", "phone", "email", "password"];
const LEVELS = ["Too weak", "Weak", "Fair", "Good", "Strong"];

function strength(pw) {
  let s = 0;
  if (pw.length >= 8) s++;
  if (pw.length >= 12) s++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s++;
  if (/\d/.test(pw) && /[^A-Za-z0-9]/.test(pw)) s++;
  return s;
}

export default function Signup() {
  const { register } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ full_name: "", phone: "", email: "", hostel_name: "", city: "", password: "" });
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState({});
  const [banner, setBanner] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));
  const score = strength(form.password);

  async function submit(e) {
    e.preventDefault();
    if (step === 1) {
      if (form.password !== confirm) return setErrors({ confirm: "Passwords don’t match." });
      setErrors({});
      return setStep(2);
    }
    setBusy(true);
    setErrors({});
    setBanner("");
    try {
      await register(form);
      toast.success("Your hostel account is ready.");
      navigate("/app", { replace: true });
    } catch (err) {
      setErrors(err.fields ?? {});
      if (STEP_ONE.some((k) => err.fields?.[k])) setStep(1);
      if (!Object.keys(err.fields ?? {}).length) setBanner(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthLayout
      title={step === 1 ? "Create your account" : "Tell us about your hostel"}
      subtitle={step === 1 ? "You’ll be the owner of this hostel account." : "We’ll set up your organisation and first branch."}
      footer={<>Already have an account? <Link to="/login">Log in</Link></>}
    >
      <div className="stepper" aria-label={`Step ${step} of 2`}>
        <span className="on" /><span className={step === 2 ? "on" : ""} />
        <small>Step {step} of 2</small>
      </div>
      <form onSubmit={submit} key={step}>
        {banner && <div className="alert" role="alert">{banner}</div>}
        {step === 1 ? (
          <>
            <Field label="Your name" name="full_name" value={form.full_name} onChange={set("full_name")} error={errors.full_name} autoComplete="name" required autoFocus />
            <div className="row">
              <Field label="Mobile number" name="phone" value={form.phone} onChange={set("phone")} error={errors.phone} hint="Like 98XXXXXXXX" autoComplete="tel" inputMode="tel" required />
              <Field label="Email" name="email" type="email" value={form.email} onChange={set("email")} error={errors.email} autoComplete="email" optional />
            </div>
            <Field label="Password" name="password" type="password" value={form.password} onChange={set("password")} error={errors.password} autoComplete="new-password" minLength={8} required />
            {form.password && (
              <div className="meter" aria-live="polite">
                <span>{[0, 1, 2, 3].map((i) => <i key={i} className={i < score ? `on s${score}` : ""} />)}</span>
                <small>{LEVELS[score]}</small>
              </div>
            )}
            <Field label="Confirm password" name="confirm" type="password" value={confirm} onChange={setConfirm} error={errors.confirm} autoComplete="new-password" required />
            <Button block>Continue</Button>
          </>
        ) : (
          <>
            <Field label="Hostel name" name="hostel_name" value={form.hostel_name} onChange={set("hostel_name")} error={errors.hostel_name} autoComplete="organization" required autoFocus />
            <Field label="City" name="city" value={form.city} onChange={set("city")} error={errors.city} autoComplete="address-level2" required />
            <div className="btn-pair">
              <Button type="button" variant="ghost" onClick={() => setStep(1)}>Back</Button>
              <Button loading={busy}>{busy ? "Creating account…" : "Create account"}</Button>
            </div>
          </>
        )}
      </form>
    </AuthLayout>
  );
}
