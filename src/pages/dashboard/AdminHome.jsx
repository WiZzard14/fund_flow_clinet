import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api, { apiError } from "../../lib/api.js";
import StatCard from "../../components/StatCard.jsx";
import EmptyState from "../../components/EmptyState.jsx";

export default function AdminHome() {
  const [stats, setStats] = useState({});
  const [campaigns, setCampaigns] = useState([]);
  const load = () => Promise.all([
    api.get("/stats/admin"),
    api.get("/campaigns/admin", { params: { status: "pending" } })
  ]).then(([statsResponse, campaignResponse]) => {
    setStats(statsResponse.data);
    setCampaigns(campaignResponse.data.campaigns);
  });
  useEffect(() => { load(); }, []);

  const decide = async (id, status) => {
    const reason = status === "rejected" ? window.prompt("Rejection reason (optional)") || "" : "";
    try {
      await api.patch(`/campaigns/${id}/status`, { status, reason });
      toast.success(`Campaign ${status}`);
      load();
    } catch (error) {
      toast.error(apiError(error));
    }
  };

  return <><div className="dashboard-title"><span className="eyebrow">Platform operations</span><h1>Admin control centre</h1></div><div className="stats-grid"><StatCard label="Supporters" value={stats.supporters || 0} /><StatCard label="Creators" value={stats.creators || 0} /><StatCard label="Available credits" value={stats.totalAvailableCredits || 0} /><StatCard label="Payments processed" value={`$${stats.totalPaymentsProcessed || 0}`} /><StatCard label="Campaign approvals" value={stats.pendingCampaigns || 0} /><StatCard label="Withdrawal requests" value={stats.pendingWithdrawals || 0} /></div><section className="panel"><div className="panel-head"><h2>Campaign approvals</h2></div>{campaigns.length ? <div className="table-wrap"><table><thead><tr><th>Campaign</th><th>Creator</th><th>Goal</th><th>Deadline</th><th>Actions</th></tr></thead><tbody>{campaigns.map((campaign) => <tr key={campaign._id}><td>{campaign.title}</td><td>{campaign.creatorName}</td><td>{campaign.fundingGoal} credits</td><td>{new Date(campaign.deadline).toLocaleDateString()}</td><td><div className="table-actions"><button className="btn btn-small btn-primary" onClick={() => decide(campaign._id, "approved")}>Approve</button><button className="btn btn-small btn-danger" onClick={() => decide(campaign._id, "rejected")}>Reject</button></div></td></tr>)}</tbody></table></div> : <EmptyState title="No campaigns waiting for approval" />}</section></>;
}
