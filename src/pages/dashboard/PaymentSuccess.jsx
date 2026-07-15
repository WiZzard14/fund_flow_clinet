import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import api from "../../lib/api.js";
import { useAuth } from "../../context/AuthContext.jsx";
import Loading from "../../components/Loading.jsx";

export default function PaymentSuccess() {
  const [params] = useSearchParams(); const [state, setState] = useState("loading"); const { refreshUser } = useAuth();
  useEffect(() => { const id = params.get("session_id"); if (!id) return setState("error"); api.get(`/payments/verify-session/${id}`).then(async () => { await refreshUser(); setState("success"); }).catch(() => setState("error")); }, []);
  if (state === "loading") return <Loading />;
  return <section className="panel success-panel"><h1>{state === "success" ? "Payment successful" : "Payment could not be verified"}</h1><p>{state === "success" ? "Your purchased credits are now available in your account." : "Check your Stripe payment and try opening the success page again."}</p><Link className="btn btn-primary" to="/dashboard/payment-history">View payment history</Link></section>;
}
