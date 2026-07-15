import { Bell } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../lib/api.js";

export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([]);
  const [unread, setUnread] = useState(0);
  const boxRef = useRef(null);
  const navigate = useNavigate();

  const load = async () => {
    const { data } = await api.get("/notifications");
    setItems(data.notifications);
    setUnread(data.unread);
  };

  useEffect(() => { load().catch(() => {}); }, []);
  useEffect(() => {
    const close = (event) => { if (!boxRef.current?.contains(event.target)) setOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const openItem = async (item) => {
    if (!item.read) await api.patch(`/notifications/${item._id}/read`);
    setOpen(false);
    navigate(item.actionRoute || "/dashboard");
    load().catch(() => {});
  };

  const readAll = async () => {
    await api.patch("/notifications/read-all");
    setUnread(0);
    setItems((current) => current.map((item) => ({ ...item, read: true })));
  };

  return (
    <div className="notification-wrap" ref={boxRef}>
      <button className="icon-button" onClick={() => setOpen((value) => !value)} aria-label="Notifications">
        <Bell size={20} />{unread > 0 && <span className="notification-count">{unread}</span>}
      </button>
      {open && <div className="notification-popover">
        <div className="popover-head"><strong>Notifications</strong><button onClick={readAll}>Mark all read</button></div>
        <div className="notification-list">
          {items.length === 0 && <p className="muted padded">No notifications yet.</p>}
          {items.map((item) => <button key={item._id} className={item.read ? "notification-item" : "notification-item unread"} onClick={() => openItem(item)}>
            <span>{item.message}</span><small>{new Date(item.time).toLocaleString()}</small>
          </button>)}
        </div>
      </div>}
    </div>
  );
}
