import { Link } from "react-router-dom";
export default function NotFound(){return <section className="not-found"><span>404</span><h1>Page not found</h1><p>The page may have moved or no longer exists.</p><Link className="btn btn-primary" to="/">Back home</Link></section>}
