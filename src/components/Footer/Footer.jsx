import facebook from "../../assets/images/Facebook.svg";
import twitter from "../../assets/images/X_twitter.svg";
import instagram from "../../assets/images/Instagram.svg";
import pinterest from "../../assets/images/Pinterest.svg";

export default function Footer() {
  return (
    <footer className="footer">
      <section className="footer__wrapper">
        <h2 className="footer__logo">Snaps</h2>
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
          <img src={facebook} alt="facebook" />
          <img src={twitter} alt="x/twitter" />
          <img src={instagram} alt="instagram" />
          <img src={pinterest} alt="pinterest" />
        </div>
      </section>
      {/* <div className="footer__socials">
        <img src={facebook} alt="facebook" />
        <img src={twitter} alt="x/twitter" />
        <img src={instagram} alt="instagram" />
        <img src={pinterest} alt="pinterest" />
      </div> */}
      <div>
        <ul className="footer__copyright">
          <li>© 2024 Snaps</li>
          <li>. Terms</li>
          <li>Privacy</li>
          <li>Cookies</li>
        </ul>
      </div>
    </footer>
  );
}
