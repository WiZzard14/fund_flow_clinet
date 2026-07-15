import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext.jsx";
import { apiError } from "../lib/api.js";

export default function Login() {
  const { login, googleLogin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [busy, setBusy] = useState(false);
  const destination = location.state?.from || "/dashboard";
  const submit = async (event) => {
    event.preventDefault(); setBusy(true);
    const form = new FormData(event.currentTarget);
    try { await login(form.get("email"), form.get("password")); toast.success("Welcome back"); navigate(destination); }
    catch (error) { toast.error(apiError(error, "Login failed")); } finally { setBusy(false); }
  };
  const google = async () => { try { await googleLogin(); navigate("/dashboard"); } catch (e) { toast.error(apiError(e)); } };
  return <section className="auth-section"><div className="auth-card"><span className="eyebrow">Welcome back</span><h1>Sign in to FundFlow</h1><form onSubmit={submit} className="form-stack"><label>Email<input name="email" type="email" required /></label><label>Password<input name="password" type="password" required /></label><button disabled={busy} className="btn btn-primary btn-block">{busy ? "Signing in…" : "Login"}</button></form><div className="divider"><span>or</span></div><button className="btn btn-light btn-block" onClick={google}>Continue with Google</button><p className="auth-foot">New here? <Link to="/register">Create an account</Link></p></div></section>;
}
