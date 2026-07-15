import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api, { apiError } from "../../lib/api.js";
import StatCard from "../../components/StatCard.jsx";
import EmptyState from "../../components/EmptyState.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import Modal from "../../components/Modal.jsx";

export default function CreatorHome() {
  const [stats, setStats] = useState({}); const [items, setItems] = useState([]); const [selected, setSelected] = useState(null); const { refreshUser } = useAuth();
  const load = () => Promise.all([api.get("/stats/creator"), api.get("/contributions/creator/pending")]).then(([a,b]) => { setStats(a.data); setItems(b.data.contributions); });
  useEffect(() => { load(); }, []);
  const act = async (id, status) => { try { await api.patch(`/contributions/${id}/status`, { status }); toast.success(`Contribution ${status}`); await Promise.all([load(), refreshUser()]); } catch (e) { toast.error(apiError(e)); } };
  return <><div className="dashboard-title"><span className="eyebrow">Creator overview</span><h1>Build, review, and grow</h1></div><div className="stats-grid"><StatCard label="Total campaigns" value={stats.totalCampaigns || 0} /><StatCard label="Active campaigns" value={stats.activeCampaigns || 0} /><StatCard label="Total raised" value={`${stats.totalRaised || 0} cr`} /><StatCard label="Withdrawable" value={`${stats.availableBalance || 0} cr`} /></div><section className="panel"><div className="panel-head"><h2>Contributions to review</h2></div>{items.length ? <div className="table-wrap"><table><thead><tr><th>Supporter</th><th>Campaign</th><th>Credits</th><th>Message</th><th>Actions</th></tr></thead><tbody>{items.map((item) => <tr key={item._id}><td>{item.supporterName}</td><td>{item.campaignTitle}</td><td>{item.amount}</td><td><button className="btn btn-small btn-light" onClick={() => setSelected(item)}>View Contribution</button></td><td><div className="table-actions"><button className="btn btn-small btn-primary" onClick={() => act(item._id, "approved")}>Approve</button><button className="btn btn-small btn-danger" onClick={() => act(item._id, "rejected")}>Reject</button></div></td></tr>)}</tbody></table></div> : <EmptyState title="No pending contributions" />}</section><Modal open={Boolean(selected)} title="Contribution details" onClose={() => setSelected(null)}>{selected && <div className="detail-list"><p><strong>Supporter</strong><span>{selected.supporterName}</span></p><p><strong>Campaign</strong><span>{selected.campaignTitle}</span></p><p><strong>Contribution</strong><span>{selected.amount} credits</span></p><p><strong>Message</strong><span>{selected.message || "No message was included."}</span></p></div>}</Modal></>;
}
