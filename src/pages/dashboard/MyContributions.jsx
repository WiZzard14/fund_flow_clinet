import { useEffect, useState } from "react";
import api from "../../lib/api.js";
import StatusBadge from "../../components/StatusBadge.jsx";
import Pagination from "../../components/Pagination.jsx";
import EmptyState from "../../components/EmptyState.jsx";

export default function MyContributions() {
  const [items, setItems] = useState([]); const [pagination, setPagination] = useState({ page: 1, pages: 1 });
  const load = (page = 1) => api.get("/contributions/mine", { params: { page } }).then(({ data }) => { setItems(data.contributions); setPagination(data.pagination); });
  useEffect(() => { load(); }, []);
  return <><div className="dashboard-title"><span className="eyebrow">Contribution tracking</span><h1>My contributions</h1></div><section className="panel">{items.length ? <div className="table-wrap"><table><thead><tr><th>Campaign</th><th>Creator</th><th>Credits</th><th>Date</th><th>Status</th></tr></thead><tbody>{items.map((item) => <tr key={item._id}><td>{item.campaignTitle}</td><td>{item.creatorName}</td><td>{item.amount}</td><td>{new Date(item.createdAt).toLocaleDateString()}</td><td><StatusBadge value={item.status} /></td></tr>)}</tbody></table></div> : <EmptyState title="No contributions yet" />}<Pagination page={pagination.page} pages={pagination.pages} onChange={load} /></section></>;
}
