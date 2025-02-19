import Credit from "../Credit/Credit";
import "./Image.scss";
import { Link } from "react-router-dom";

export default function Image({ source, credit, alt, id }) {
  return (
    <div className="photo-card__img-wrapper">
      <Link to={`/photos/${id}`} key={id}>
        <img className="photo-card__img" src={source} alt={alt} />
      </Link>
      <Credit credit={credit} />
    </div>
  );
}
