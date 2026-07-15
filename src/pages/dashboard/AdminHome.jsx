import { useEffect, useState } from "react";
import api from "../../lib/api.js";
import StatCard from "../../components/StatCard.jsx";

export default function AdminHome() {
  const [stats, setStats] = useState({});
  useEffect(() => { api.get("/stats/admin").then(({ data }) => setStats(data)); }, []);
  return <><div className="dashboard-title"><span className="eyebrow">Platform operations</span><h1>Admin control centre</h1></div><div className="stats-grid"><StatCard label="Supporters" value={stats.supporters || 0} /><StatCard label="Creators" value={stats.creators || 0} /><StatCard label="Available credits" value={stats.totalAvailableCredits || 0} /><StatCard label="Payments processed" value={`$${stats.totalPaymentsProcessed || 0}`} /><StatCard label="Campaign approvals" value={stats.pendingCampaigns || 0} /><StatCard label="Withdrawal requests" value={stats.pendingWithdrawals || 0} /></div><section className="panel"><h2>Admin checklist</h2><div className="checklist"><p>Review pending campaigns before they become public.</p><p>Process creator withdrawals only after checking available balance.</p><p>Investigate reports and suspend or delete fraudulent campaigns.</p><p>Keep user roles aligned with platform responsibilities.</p></div></section></>;
}
