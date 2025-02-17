import Credit from "../Credit/Credit";
import "./Image.scss";

export default function Image({ source, credit, alt }) {
  return (
    <div className="photo-card__img-wrapper">
      <img className="photo-card__img" src={source} alt={alt} />
      <Credit credit={credit} />
    </div>
  );
}
