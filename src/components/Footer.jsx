import { Code2, Globe2, Users } from "lucide-react";
import Brand from "./Brand.jsx";

export default function Footer() {
  return <footer className="site-footer"><div className="container footer-grid">
    <div><Brand /><p>Transparent crowdfunding for projects, causes, and products that deserve support.</p></div>
    <div><strong>Connect</strong><div className="socials">
      <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Users /></a>
      <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"><Globe2 /></a>
      <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub"><Code2 /></a>
    </div></div>
  </div><div className="container footer-bottom">© {new Date().getFullYear()} FundFlow. Built for the Junior MERN assessment.</div></footer>;
}
