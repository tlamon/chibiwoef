import { Link, useLocation } from "react-router-dom";
import PawIcon from "../assets/paw.svg";
import InstagramIcon from "../assets/instagram.svg";
import FacebookIcon from "../assets/facebook.svg";
import BtnWhatsApp from "../assets/btn-mobile-whatsapp.png";
import BtnMessenger from "../assets/btn-mobile-messenger.png";
import BtnInstagram from "../assets/btn-mobile-instagram.png";

export default function Footer() {
  const { pathname } = useLocation();
  const showMobileStickyActions = pathname !== "/contact";

  return (
    <>
      {showMobileStickyActions && (
        <nav
          className="mobile-sticky-actions"
          aria-label="Snel een afspraak maken"
        >
          <Link
            to="/contact#behandeling"
            className="mobile-sticky-actions__booking"
          >
            <span>Boek afspraak</span>
          </Link>
          <a
            href={`https://wa.me/32496309459?text=${encodeURIComponent(
              "Hey! Ik wil graag een afspraak aanvragen voor mijn hond/kat.\n\n" +
                "Ras: \n" +
                "Reu/teef: \n" +
                "Leeftijd: \n" +
                "Behandeling: \n" +
                "Extra info: \n" +
                "Gewenste datums/dagen: \n\n" +
                "Bedankt!"
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-sticky-actions__link"
            aria-label="Bericht via WhatsApp"
          >
            <img src={BtnWhatsApp} alt="" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <a
            href="https://m.me/61594738795832"
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-sticky-actions__link"
            aria-label="Bericht via Messenger"
          >
            <img src={BtnMessenger} alt="" aria-hidden="true" />
            <span>Messenger</span>
          </a>
          <a
            href="https://ig.me/m/chibiwoef"
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-sticky-actions__link"
            aria-label="Bericht via Instagram"
          >
            <img src={BtnInstagram} alt="" aria-hidden="true" />
            <span>Instagram</span>
          </a>
        </nav>
      )}

      <footer className="footer">
        <div className="container">
          <div className="footer__grid">
            <div>
              <div className="footer__brand">♥ ChibiWoef</div>
              <p className="footer__tagline">
                Zorg voor jouw trouwe viervoeters <br />
                met liefde, rust en begrip
              </p>
            </div>

            <div>
              <div className="footer__heading">Pagina's</div>
              <ul className="footer__links">
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/tarieven">Tarieven</Link>
                </li>
                <li>
                  <Link to="/huisregels">Huisregels</Link>
                </li>
                <li>
                  <Link to="/contact">Contact</Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="footer__heading">Contact</div>
              <ul className="footer__links">
                <li>
                  <a href="tel:0496/309.459">
                    <span className="footer__contact-icon footer__contact-icon--text">
                      &#9742;
                    </span>
                    0496/309.459
                  </a>
                </li>
                <li>
                  <a href="mailto:chibiwoef@gmail.com">
                    <span className="footer__contact-icon footer__contact-icon--text">
                      ◛
                    </span>
                    chibiwoef@gmail.com
                  </a>
                </li>
                <li className="footer__contact-item">
                  <span className="footer__contact-icon footer__contact-icon--text">
                    ⌂
                  </span>
                  Langerheide 26, Haacht
                </li>
              </ul>
            </div>
          </div>

          <div className="footer__bottom">
            <span>
              © 2027 ChibiWoef. All rights reserved. ·{" "}
              <Link to="/privacy">Privacyverklaring</Link> · BE0680709970
            </span>
            <span className="footer__paw">
              <img
                src={PawIcon}
                alt=""
                aria-hidden="true"
                className="footer__paw-icon"
              />
            </span>
            <span>
              Made with ♥ by{" "}
              <a
                href="mailto:tjankui@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Lemoon
              </a>
            </span>
            <a
              href="https://www.facebook.com/profile.php?id=61594738795832"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="footer__social footer__social--first"
            >
              <img
                src={FacebookIcon}
                alt="Facebook"
                className="footer__social-icon"
              />
            </a>
            <a
              href="https://www.instagram.com/chibiwoef"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="footer__social"
            >
              <img
                src={InstagramIcon}
                alt="Instagram"
                className="footer__social-icon"
              />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
