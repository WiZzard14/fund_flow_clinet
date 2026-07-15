import { useEffect, useState } from "react";
import api from "../../lib/api.js";
import StatCard from "../../components/StatCard.jsx";
import StatusBadge from "../../components/StatusBadge.jsx";
import EmptyState from "../../components/EmptyState.jsx";

export default function SupporterHome() {
  const [stats, setStats] = useState({}); const [items, setItems] = useState([]);
  useEffect(() => { Promise.all([api.get("/stats/supporter"), api.get("/contributions/approved")]).then(([a,b]) => { setStats(a.data); setItems(b.data.contributions); }); }, []);
  return <><div className="dashboard-title"><span className="eyebrow">Supporter overview</span><h1>Your impact dashboard</h1></div><div className="stats-grid"><StatCard label="All contributions" value={stats.totalContributions || 0} /><StatCard label="Pending review" value={stats.pendingContributions || 0} /><StatCard label="Approved credits" value={stats.totalApprovedAmount || 0} /><StatCard label="Available credits" value={stats.availableCredits || 0} /></div><section className="panel"><div className="panel-head"><h2>Approved contributions</h2></div>{items.length ? <div className="table-wrap"><table><thead><tr><th>Campaign</th><th>Creator</th><th>Credits</th><th>Status</th></tr></thead><tbody>{items.map((item) => <tr key={item._id}><td>{item.campaignTitle}</td><td>{item.creatorName}</td><td>{item.amount}</td><td><StatusBadge value={item.status} /></td></tr>)}</tbody></table></div> : <EmptyState title="No approved contributions yet" />}</section></>;
}
