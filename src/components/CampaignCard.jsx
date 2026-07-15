import { Link } from "react-router-dom";

export default function CampaignCard({ campaign }) {
  const progress = Math.min(100, Math.round((campaign.amountRaised / campaign.fundingGoal) * 100));
  return (
    <article className="campaign-card">
      <img src={campaign.imageUrl} alt={campaign.title} />
      <div className="campaign-card-body">
        <span className="eyebrow">{campaign.category}</span>
        <h3>{campaign.title}</h3>
        <p>by {campaign.creatorName}</p>
        <div className="progress"><span style={{ width: `${progress}%` }} /></div>
        <div className="campaign-meta"><strong>{campaign.amountRaised} credits</strong><span>{progress}% funded</span></div>
        <Link className="btn btn-dark btn-block" to={`/campaigns/${campaign._id}`}>View details</Link>
      </div>
    </article>
  );
}
