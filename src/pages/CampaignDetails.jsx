import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import api, { apiError } from "../lib/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import Loading from "../components/Loading.jsx";
import StatusBadge from "../components/StatusBadge.jsx";

export default function CampaignDetails() {
  const { id } = useParams();
  const { user, refreshUser } = useAuth();
  const [campaign, setCampaign] = useState(null);
  useEffect(() => { api.get(`/campaigns/${id}`).then(({ data }) => setCampaign(data.campaign)); }, [id]);
  if (!campaign) return <Loading full />;
  const progress = Math.min(100, Math.round((campaign.amountRaised / campaign.fundingGoal) * 100));
  const contribute = async (event) => {
    event.preventDefault();

    const formElement = event.currentTarget;
    const formData = new FormData(formElement);

    try {
      await api.post("/contributions", {
        campaignId: id,
        amount: Number(formData.get("amount")),
        message: formData.get("message"),
      });

      await refreshUser();

      formElement.reset();

      toast.success("Contribution submitted for review");
    } catch (error) {
      toast.error(apiError(error));
    }
  };
  const report = async () => {
    const reason = window.prompt("Why is this campaign suspicious or fraudulent?");
    if (!reason) return;
    try { await api.post("/reports", { campaignId: id, reason }); toast.success("Report submitted"); } catch (e) { toast.error(apiError(e)); }
  };
  return <section className="section container"><div className="details-grid"><div><img className="details-image" src={campaign.imageUrl} alt={campaign.title} /><div className="story-card"><span className="eyebrow">Campaign story</span><h2>{campaign.title}</h2><p className="story-text">{campaign.story}</p><h3>Reward information</h3><p>{campaign.rewardInfo}</p></div></div><aside className="funding-card"><div className="inline-between"><span className="eyebrow">{campaign.category}</span><StatusBadge value={campaign.status} /></div><h1>{campaign.title}</h1><p>Created by <strong>{campaign.creatorName}</strong></p><div className="big-number">{campaign.amountRaised} <small>credits raised</small></div><div className="progress large"><span style={{ width: `${progress}%` }} /></div><div className="inline-between"><span>{progress}% funded</span><span>Goal: {campaign.fundingGoal}</span></div><dl><div><dt>Minimum</dt><dd>{campaign.minimumContribution} credits</dd></div><div><dt>Deadline</dt><dd>{new Date(campaign.deadline).toLocaleDateString()}</dd></div></dl>{user?.role === "supporter" ? <><form className="form-stack" onSubmit={contribute}><label>Contribution amount<input name="amount" type="number" min={campaign.minimumContribution} required /></label><label>Message (optional)<textarea name="message" rows="3" /></label><button className="btn btn-primary btn-block">Contribute credits</button></form><button className="link-danger" onClick={report}>Report suspicious campaign</button></> : <p className="notice">Login as a Supporter to contribute.</p>}</aside></div></section>;
}
