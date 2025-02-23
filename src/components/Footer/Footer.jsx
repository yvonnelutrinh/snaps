import { Link } from "react-router-dom";
import facebook from "../../assets/images/Facebook.svg";
import instagram from "../../assets/images/Instagram.svg";
import pinterest from "../../assets/images/Pinterest.svg";
import twitter from "../../assets/images/X_twitter.svg";
import "./Footer.scss";

export default function Footer() {
  return (
    <footer className="footer">
      <section className="footer__wrapper">
        <div className="footer__logo-wrapper">
          <Link to="">
            <h2 className="footer__logo">Snaps</h2>
          </Link>
        </div>
        <nav className="footer__nav">
          <ul className="footer__links">
            <li>For photographers</li>
            <li>Hire talent</li>
            <li>Inspiration</li>
          </ul>
          <ul className="footer__links">
            <li>About</li>
            <li>Careers</li>
            <li>Support</li>
          </ul>
        </nav>
        <div className="footer__socials">
          <a href="https://www.facebook.com/" target="_blank">
            <img src={facebook} alt="facebook" />
          </a>
          <a href="https://www.x.com/" target="_blank">
            <img src={twitter} alt="x/twitter" />
          </a>
          <a href="https://www.instagram.com/" target="_blank">
            <img src={instagram} alt="instagram" />
          </a>
          <a href="https://www.pinterest.com/" target="_blank">
            <img src={pinterest} alt="pinterest" />
          </a>
        </div>
      </section>
      <ul className="footer__copyright">
        <li>© 2024 Snaps</li>
        <li>. Terms</li>
        <li>Privacy</li>
        <li>Cookies</li>
      </ul>
    </footer>
  );
}
