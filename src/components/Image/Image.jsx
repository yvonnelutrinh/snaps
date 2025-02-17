import Credit from "../Credit/Credit";
import placeholderImage from "../../assets/images/Arrow.svg"; //using placeholder stock photography now

export default function Image({ source, credit }) {
  return (
    <div className="photo-card__img-wrapper">
      <img className="photo-card__img" src={source} alt="photo placeholder" />
      <Credit credit={credit} />
    </div>
  );
}
