import "./Credit.scss";

export default function Credit({ credit }) {
  return (
    <div className="photo-card__credit">
      <p className="photo-card__name">{credit}</p>
    </div>
  );
}
