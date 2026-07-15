import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import api from "../lib/api.js";
import CampaignCard from "../components/CampaignCard.jsx";
import EmptyState from "../components/EmptyState.jsx";

const slides = [
  { eyebrow: "Back brave ideas", title: "Small contributions can launch life-changing projects.", text: "Discover transparent campaigns, contribute platform credits, and follow every milestone.", image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1800&q=85" },
  { eyebrow: "Create with confidence", title: "Turn your project story into a community movement.", text: "Launch a campaign, review supporters, publish updates, and withdraw approved funds.", image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1800&q=85" },
  { eyebrow: "Built for trust", title: "Clear approvals, notifications, reports, and payment history.", text: "Every role gets the tools needed to keep the platform safe and accountable.", image: "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=1800&q=85" }
];

const testimonials = [
  ["Nadia Rahman", "FundFlow made it easy to understand where my credits went and what changed after approval."],
  ["Arif Hasan", "The creator dashboard keeps campaign reviews, earnings, and withdrawal requests in one place."],
  ["Maliha Chowdhury", "I found an education project I truly cared about and received updates right away."]
];

export default function Home() {
  const [campaigns, setCampaigns] = useState([]);
  useEffect(() => { api.get("/campaigns/top").then(({ data }) => setCampaigns(data.campaigns)).catch(() => {}); }, []);
  return <>
    <section className="hero">
      <Swiper modules={[Navigation, Pagination, Autoplay]} navigation pagination={{ clickable: true }} autoplay={{ delay: 5000 }} loop>
        {slides.map((slide) => <SwiperSlide key={slide.title}><div className="hero-slide" style={{ backgroundImage: `linear-gradient(90deg, rgba(6,17,17,.86), rgba(6,17,17,.24)), url(${slide.image})` }}>
          <div className="container hero-copy"><motion.span initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="eyebrow light">{slide.eyebrow}</motion.span><motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 }}>{slide.title}</motion.h1><p>{slide.text}</p><div className="hero-actions"><Link className="btn btn-primary" to="/explore">Explore campaigns</Link><Link className="btn btn-light" to="/register">Start your journey</Link></div></div>
        </div></SwiperSlide>)}
      </Swiper>
    </section>

    <section className="section container"><div className="section-heading"><div><span className="eyebrow">Community favourites</span><h2>Top funded campaigns</h2></div><Link to="/explore">View all campaigns →</Link></div>
      <div className="card-grid">{campaigns.map((item) => <CampaignCard key={item._id} campaign={item} />)}</div>
      {!campaigns.length && <EmptyState title="Campaigns are being prepared" />}
    </section>

    <section className="section section-soft"><div className="container"><div className="center-heading"><span className="eyebrow">Three simple steps</span><h2>How FundFlow works</h2></div><div className="steps-grid">{[["01", "Find a campaign", "Browse approved campaigns by category, goal, or deadline."],["02", "Contribute credits", "Reserve your credits while the creator reviews your contribution."],["03", "Follow the impact", "Receive status notifications and track your full contribution history."]].map(([n,t,d]) => <motion.article whileHover={{ y: -6 }} key={n} className="step-card"><b>{n}</b><h3>{t}</h3><p>{d}</p></motion.article>)}</div></div></section>

    <section className="section container"><div className="split-section"><div><span className="eyebrow">Explore by category</span><h2>Support the kind of change you want to see.</h2><p>Technology, health, education, art, community initiatives, animal welfare, and more.</p><Link className="btn btn-dark" to="/explore">Browse all categories</Link></div><div className="category-cloud">{["Technology","Education","Health","Community","Art","Animals"].map((item) => <span key={item}>{item}</span>)}</div></div></section>

    <section className="impact-band"><div className="container impact-grid"><div><strong>3 roles</strong><span>Supporter, Creator, Admin</span></div><div><strong>100%</strong><span>Visible status tracking</span></div><div><strong>24/7</strong><span>Campaign discovery</span></div><div><strong>1 place</strong><span>Payments and withdrawals</span></div></div></section>

    <section className="section container"><div className="center-heading"><span className="eyebrow">Real experiences</span><h2>What our community says</h2></div><Swiper modules={[Pagination, Autoplay]} pagination={{ clickable: true }} autoplay={{ delay: 4000 }} spaceBetween={24} breakpoints={{ 760: { slidesPerView: 2 }, 1080: { slidesPerView: 3 } }}>
      {testimonials.map(([name, quote]) => <SwiperSlide key={name}><article className="testimonial"><img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=daff7d&color=071b1a`} alt={name} /><p>“{quote}”</p><strong>{name}</strong></article></SwiperSlide>)}
    </Swiper></section>
  </>;
}
