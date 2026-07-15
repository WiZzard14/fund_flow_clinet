import { HeartHandshake } from "lucide-react";
import { Link } from "react-router-dom";

export default function Brand({ compact = false }) {
  return (
    <Link to="/" className="brand" aria-label="FundFlow home">
      <span className="brand-mark"><HeartHandshake size={22} /></span>
      {!compact && <span>FundFlow</span>}
    </Link>
  );
}
