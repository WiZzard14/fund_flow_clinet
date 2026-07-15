import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext.jsx";
import { uploadImage } from "../lib/uploadImage.js";
import { apiError } from "../lib/api.js";

export default function Register() {
  const { register, googleLogin } = useAuth();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [googleRole, setGoogleRole] = useState("supporter");
  const submit = async (event) => {
    event.preventDefault(); setBusy(true);
    const form = new FormData(event.currentTarget);
    try {
      const password = form.get("password");
      if (password.length < 6 || !/[A-Z]/.test(password) || !/[0-9]/.test(password)) throw new Error("Password needs 6+ characters, an uppercase letter, and a number");
      let photoUrl = form.get("photoUrl");
      const file = form.get("photoFile");
      if (file?.size) photoUrl = await uploadImage(file);
      await register({ name: form.get("name"), email: form.get("email"), password, photoUrl, role: form.get("role") });
      toast.success("Account created with starter credits"); navigate("/dashboard");
    } catch (error) { toast.error(apiError(error, error.message || "Registration failed")); } finally { setBusy(false); }
  };
  const google = async () => { try { await googleLogin(googleRole); navigate("/dashboard"); } catch (e) { toast.error(apiError(e)); } };
  return <section className="auth-section"><div className="auth-card auth-card-wide"><span className="eyebrow">Join the community</span><h1>Create your account</h1><form onSubmit={submit} className="form-grid"><label>Full name<input name="name" required /></label><label>Email<input name="email" type="email" required /></label><label>Password<input name="password" type="password" required placeholder="6+ chars, uppercase and number" /></label><label>Role<select name="role" defaultValue="supporter"><option value="supporter">Supporter — starts with 50 credits</option><option value="creator">Creator — starts with 20 credits</option></select></label><label>Photo URL (optional)<input name="photoUrl" type="url" /></label><label>Or upload photo<input name="photoFile" type="file" accept="image/*" /></label><button disabled={busy} className="btn btn-primary btn-block form-span">{busy ? "Creating account…" : "Register"}</button></form><div className="divider"><span>or</span></div><div className="google-row"><select value={googleRole} onChange={(e) => setGoogleRole(e.target.value)}><option value="supporter">Join Google as Supporter</option><option value="creator">Join Google as Creator</option></select><button className="btn btn-light" onClick={google}>Continue with Google</button></div><p className="auth-foot">Already registered? <Link to="/login">Login</Link></p></div></section>;
}
