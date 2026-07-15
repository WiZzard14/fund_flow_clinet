import { Home, LayoutDashboard, Menu, X } from "lucide-react";
import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import Brand from "../components/Brand.jsx";
import NotificationBell from "../components/NotificationBell.jsx";

const menus = {
  supporter: [
    ["Supporter Home", "/dashboard/supporter-home"], ["Explore Campaigns", "/dashboard/explore-campaigns"],
    ["My Contributions", "/dashboard/my-contributions"], ["Purchase Credit", "/dashboard/purchase-credit"],
    ["Payment History", "/dashboard/payment-history"]
  ],
  creator: [
    ["Creator Home", "/dashboard/creator-home"], ["Add New Campaign", "/dashboard/add-campaign"],
    ["My Campaigns", "/dashboard/my-campaigns"], ["Withdrawals", "/dashboard/withdrawals"],
    ["Payment History", "/dashboard/creator-payment-history"]
  ],
  admin: [
    ["Admin Home", "/dashboard/admin-home"], ["Manage Users", "/dashboard/manage-users"],
    ["Manage Campaigns", "/dashboard/manage-campaigns"], ["Withdrawal Requests", "/dashboard/withdrawal-requests"],
    ["Reports", "/dashboard/reports"]
  ]
};

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  return <div className="dashboard-shell">
    <aside className={open ? "dashboard-sidebar open" : "dashboard-sidebar"}>
      <div className="sidebar-brand"><Brand /><button onClick={() => setOpen(false)}><X /></button></div>
      <div className="sidebar-profile"><img src={user.photoUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName)}`} alt="" /><strong>{user.displayName}</strong><span>{user.role}</span></div>
      <nav className="sidebar-nav">
        {(menus[user.role] || []).map(([label, path], index) => <NavLink key={path} to={path} onClick={() => setOpen(false)}>{index === 0 ? <LayoutDashboard size={18} /> : <span className="nav-dot" />}{label}</NavLink>)}
        <NavLink to="/" onClick={() => setOpen(false)}><Home size={18} />Home page</NavLink>
      </nav>
      <button className="btn btn-ghost sidebar-logout" onClick={logout}>Logout</button>
    </aside>
    <div className="dashboard-main">
      <header className="dashboard-header">
        <button className="icon-button mobile-sidebar-button" onClick={() => setOpen(true)}><Menu /></button>
        <div><strong>{user.credits} credits</strong><span>{user.role === "creator" ? ` · ${user.creatorBalanceCredits} withdrawable` : ""}</span></div>
        <NotificationBell />
      </header>
      <main className="dashboard-content"><Outlet /></main><footer className="dashboard-footer">FundFlow dashboard · Transparent crowdfunding operations</footer>
    </div>
  </div>;
}
