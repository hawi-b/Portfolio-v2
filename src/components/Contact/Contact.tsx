import quote from "../../assets/quote.png";
import avatar from "../../assets/avatar2.png";
import "./Contact.css";

function Contact() {
  return (
    <section id="contact">
      <div className="quote">
        <div className="quote-word">
          <img src={quote} width="150" height="150" alt="quote" />
          <p>
            Hawi is a Team-player that makes sure everyone is on the same page.
            She delivers products on time.
          </p>
        </div>
        <div className="testimony">
          <img src={avatar} width="170" height="170" alt="testimony" />
          <h4>Doreen Edwina Owoo, Founder of Cipher</h4>
        </div>
      </div>

      <footer className="contact-info">
        <div className="word">
          <h2>Lets create something amazing together</h2>
        </div>
        <div className="address">
          <a href="mailto:hawiketema1998@gmail.com" aria-label="Send email">
            <i className="fa-solid fa-envelope" aria-hidden="true"></i>
          </a>
          <a
            href="https://github.com/lattekiki"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
          >
            <i className="fa-brands fa-github" aria-hidden="true"></i>
          </a>
          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
          >
            <i className="fa-brands fa-linkedin" aria-hidden="true"></i>
          </a>
        </div>
      </footer>
    </section>
  );
}

export default Contact;
