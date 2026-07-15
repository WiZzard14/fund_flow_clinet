export default function Loading({ full = false }) {
  return <div className={full ? "loading loading-full" : "loading"}><span className="spinner" /> Loading…</div>;
}
