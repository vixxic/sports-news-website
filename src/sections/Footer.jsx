import "../styles/sections/Footer.css";

//icons
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import { GoArrowUpRight } from "react-icons/go";

function Footer() {
  const socialMediaIcons = [
    <FaFacebookF size={25} />,
    <FaInstagram size={25} />,
    <FaTwitter size={25} />,
  ];

  return (
    <div id="footer-section">
      <div className="footer-section-banner">
        <img src="/footer-img.png" />
        <form
          onSubmit={(e) => {
            e.preventDefault();
          }}
          className="footer-email-input"
        >
          <input
            name="email"
            type="email"
            placeholder="shovon.khan0099@gmail.com"
          />
          <button type="submit">
            <GoArrowUpRight color="white" size={30} />
          </button>
        </form>
      </div>

      <div className="footer-section-social-media-con">
        <div className="social-media-con">
          {socialMediaIcons.map((icon, index) => (
            <span key={index}>{icon}</span>
          ))}
        </div>
        <p>
          Desain Source:{" "}
          <a
            href="https://www.figma.com/design/40YdjvmwQeTCSJOzoE50f9/Sports-news-websites--Community-?node-id=0-1&p=f&t=g3qGI4nCGv9t77ln-0"
            target="_blank"
          >
            click here
          </a>
        </p>
      </div>
    </div>
  );
}

export default Footer;
