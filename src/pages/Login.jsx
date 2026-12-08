import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth";
import { AuthLayout } from "../components/AuthLayout";
import { Button } from "../components/ui/Button";
import { Checkbox, Field } from "../components/ui/Field";
import { useToast } from "../components/ui/Toast";

export default function Login() {
  const { login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await login(identifier.trim(), password, remember);
      toast.success("Welcome back.");
      navigate("/app", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in with the phone number or email you signed up with."
      footer={<>New to HamroHostel? <Link to="/signup">Create your hostel</Link></>}
    >
      <form onSubmit={submit}>
        {error && <div className="alert" role="alert">{error}</div>}
        <Field label="Phone or email" name="identifier" value={identifier} onChange={setIdentifier} autoComplete="username" required autoFocus />
        <Field label="Password" name="password" type="password" value={password} onChange={setPassword} autoComplete="current-password" required />
        <div className="auth-options">
          <Checkbox checked={remember} onChange={setRemember}>Keep me logged in on this device</Checkbox>
        </div>
        <Button block loading={busy}>{busy ? "Logging in…" : "Log in"}</Button>
      </form>
    </AuthLayout>
  );
}
