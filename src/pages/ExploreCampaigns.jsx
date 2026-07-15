import { useEffect, useState } from "react";
import api from "../lib/api.js";
import CampaignCard from "../components/CampaignCard.jsx";
import Pagination from "../components/Pagination.jsx";
import EmptyState from "../components/EmptyState.jsx";

export default function ExploreCampaigns() {
  const [campaigns, setCampaigns] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1 });
  const [filters, setFilters] = useState({ search: "", category: "all", sort: "newest" });
  const load = async (page = 1) => {
    const { data } = await api.get("/campaigns", { params: { ...filters, page } });
    setCampaigns(data.campaigns); setPagination(data.pagination);
  };
  useEffect(() => { load(1).catch(() => {}); }, [filters]);
  return <section className="section container"><div className="page-heading"><span className="eyebrow">Approved and active</span><h1>Explore campaigns</h1><p>Search ideas, compare funding progress, and choose where your credits can help.</p></div><div className="filter-bar"><input placeholder="Search campaigns" value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value })} /><select value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value })}><option value="all">All categories</option>{["Technology","Education","Health","Community","Art","Animals"].map((item) => <option key={item}>{item}</option>)}</select><select value={filters.sort} onChange={(e) => setFilters({ ...filters, sort: e.target.value })}><option value="newest">Newest</option><option value="funded">Most funded</option><option value="deadline">Deadline soon</option></select></div><div className="card-grid">{campaigns.map((item) => <CampaignCard key={item._id} campaign={item} />)}</div>{!campaigns.length && <EmptyState title="No matching campaigns" text="Try a different search or category." />}<Pagination page={pagination.page} pages={pagination.pages} onChange={load} /></section>;
}
