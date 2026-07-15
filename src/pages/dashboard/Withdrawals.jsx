import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api, { apiError } from "../../lib/api.js";
import { useAuth } from "../../context/AuthContext.jsx";
import StatusBadge from "../../components/StatusBadge.jsx";

export default function Withdrawals() {
  const { user } = useAuth(); const [credits,setCredits]=useState(200); const [items,setItems]=useState([]); const load=()=>api.get("/withdrawals/mine").then(({data})=>setItems(data.withdrawals)); useEffect(()=>{load();},[]);
const submit = async (event) => {
  event.preventDefault();

  const formElement = event.currentTarget;
  const form = new FormData(formElement);

  try {
    await api.post("/withdrawals", {
      credits: Number(form.get("credits")),
      paymentSystem: form.get("paymentSystem"),
      accountNumber: form.get("accountNumber"),
    });

    toast.success("Withdrawal submitted");

    formElement.reset();
    setCredits(200);
    load();
  } catch (error) {
    toast.error(apiError(error));
  }
};
return <><div className="dashboard-title"><span className="eyebrow">20 credits = $1</span><h1>Request a withdrawal</h1><p>Available creator balance: <strong>{user.creatorBalanceCredits} credits</strong>. Minimum request: 200 credits.</p></div><section className="panel"><form className="form-grid" onSubmit={submit}><label>Credits to withdraw<input name="credits" type="number" min="200" max={user.creatorBalanceCredits} value={credits} onChange={(e)=>setCredits(Number(e.target.value))} required /></label><label>Withdrawal amount<input value={`$${(credits/20).toFixed(2)}`} readOnly /></label><label>Payment system<select name="paymentSystem"><option>Stripe</option><option>Bkash</option><option>Rocket</option><option>Nagad</option></select></label><label>Account number<input name="accountNumber" required /></label>{user.creatorBalanceCredits>=200?<button className="btn btn-primary form-span">Withdraw</button>:<p className="notice form-span">Insufficient credit</p>}</form></section><section className="panel"><h2>Recent requests</h2><div className="table-wrap"><table><thead><tr><th>Date</th><th>Credits</th><th>Amount</th><th>System</th><th>Status</th></tr></thead><tbody>{items.map(x=><tr key={x._id}><td>{new Date(x.createdAt).toLocaleDateString()}</td><td>{x.withdrawalCredit}</td><td>${x.withdrawalAmount}</td><td>{x.paymentSystem}</td><td><StatusBadge value={x.status}/></td></tr>)}</tbody></table></div></section></>;
}
