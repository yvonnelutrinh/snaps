import Credit from "../Credit/Credit";
import "./Image.scss";
import { Link } from "react-router-dom";

export default function Image({ source, credit, alt, id, link }) {
  return (
    <div className="photo-card__img-wrapper">
      {link ? (
        <Link to={`/photo/${id}`} key={id}>
          <img className="photo-card__img" src={source} alt={alt} />
        </Link>
      ) : (<img className="photo-card__img photo-card__img--details" src={source} alt={alt} />)}
      {credit && <Credit credit={credit} />}
    </div>
  );
}
