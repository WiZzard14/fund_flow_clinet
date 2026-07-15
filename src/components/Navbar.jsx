import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import Brand from "./Brand.jsx";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const repo = import.meta.env.VITE_CLIENT_REPO_URL || "https://github.com";
  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Brand />
        <button className="nav-toggle" onClick={() => setOpen((value) => !value)}>{open ? <X /> : <Menu />}</button>
        <nav className={open ? "nav-links open" : "nav-links"} onClick={() => setOpen(false)}>
          <NavLink to="/explore">Explore Campaigns</NavLink>
          {user ? <>
            <NavLink to="/dashboard" className="nav-profile"><img src={user.photoUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName)}`} alt="" /><span>Dashboard</span></NavLink>
            <span className="credit-pill">{user.credits} credits</span>
            <button className="link-button" onClick={logout}>Logout</button>
          </> : <>
            <NavLink to="/login">Login</NavLink>
            <Link className="btn btn-primary btn-small" to="/register">Register</Link>
          </>}
          <a className="btn btn-dark btn-small" href={repo} target="_blank" rel="noreferrer">Join as Developer</a>
        </nav>
      </div>
    </header>
  );
}
