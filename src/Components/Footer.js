import "./Footer.css";
import { FaInstagram, FaSnapchatGhost } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-icons">
        <a
          href="https://www.instagram.com/emaalsha/?igsh=MXVhbzR5bGt1cng0eQ%3D%3D#"
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
        >
          <FaInstagram />
        </a>

        <a
          href="https://snapchat.com/t/ShZOIIPw"
          target="_blank"
          rel="noreferrer"
          aria-label="Snapchat"
        >
          <FaSnapchatGhost />
        </a>
      </div>

      <p className="footer-text">©emaalsha</p>
    </footer>
  );
}
