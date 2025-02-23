import { Link } from "react-router-dom";
import arrow from "../../assets/images/Arrow.svg";
import "./BackButton.scss";

export default function BackButton() {
  return (
    <Link to="/">
      <div className="header__back">
        <img src={arrow} alt="back arrow icon" className="header__icon" />
        <p>Home</p>
      </div>
    </Link>
  );
}
