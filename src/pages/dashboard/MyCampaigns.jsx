import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api, { apiError } from "../../lib/api.js";
import StatusBadge from "../../components/StatusBadge.jsx";
import EmptyState from "../../components/EmptyState.jsx";

export default function MyCampaigns() {
  const [items, setItems] = useState([]); const load = () => api.get("/campaigns/mine").then(({ data }) => setItems(data.campaigns));
  useEffect(() => { load(); }, []);
  const edit = async (item) => { const title = window.prompt("Campaign title", item.title); if (!title) return; const story = window.prompt("Campaign story", item.story); if (!story) return; const rewardInfo = window.prompt("Reward information", item.rewardInfo); if (!rewardInfo) return; try { await api.patch(`/campaigns/${item._id}`, { title, story, rewardInfo }); toast.success("Campaign updated"); load(); } catch (e) { toast.error(apiError(e)); } };
  const remove = async (id) => { if (!window.confirm("Delete this campaign and refund reserved contributions?")) return; try { await api.delete(`/campaigns/${id}`); toast.success("Campaign deleted"); load(); } catch (e) { toast.error(apiError(e)); } };
  return <><div className="dashboard-title"><span className="eyebrow">Creator campaigns</span><h1>My campaigns</h1></div><section className="panel">{items.length ? <div className="table-wrap"><table><thead><tr><th>Campaign</th><th>Deadline</th><th>Raised</th><th>Status</th><th>Actions</th></tr></thead><tbody>{items.map((item) => <tr key={item._id}><td>{item.title}</td><td>{new Date(item.deadline).toLocaleDateString()}</td><td>{item.amountRaised}</td><td><StatusBadge value={item.status} /></td><td><div className="table-actions"><button className="btn btn-small btn-light" onClick={() => edit(item)}>Update</button><button className="btn btn-small btn-danger" onClick={() => remove(item._id)}>Delete</button></div></td></tr>)}</tbody></table></div> : <EmptyState title="You have not created a campaign" />}</section></>;
}
