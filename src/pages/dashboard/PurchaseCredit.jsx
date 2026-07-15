import toast from "react-hot-toast";
import api, { apiError } from "../../lib/api.js";
const packs = [[100,10],[300,25],[800,60],[1500,110]];
export default function PurchaseCredit() {
  const buy = async (credits) => { try { const { data } = await api.post("/payments/checkout-session", { credits }); window.location.assign(data.url); } catch (e) { toast.error(apiError(e)); } };
  return <><div className="dashboard-title"><span className="eyebrow">Stripe payment</span><h1>Purchase platform credits</h1><p>Supporters buy 10 credits for each dollar, with discounted larger packages.</p></div><div className="package-grid">{packs.map(([credits, price]) => <article className="package-card" key={credits}><span>Credit package</span><strong>{credits}</strong><small>credits</small><h3>${price}</h3><button className="btn btn-primary btn-block" onClick={() => buy(credits)}>Pay with Stripe</button></article>)}</div></>;
}
