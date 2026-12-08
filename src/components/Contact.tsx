import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:bhaskaryerrolla99@gmail.com" data-cursor="disable">
                bhaskaryerrolla99@gmail.com
              </a>
            </p>
            <h4>Phone</h4>
            <p>
              <a href="tel:+971502049344" data-cursor="disable">
                +971 502049344
              </a>
              <br />
              <a href="tel:+919966567791" data-cursor="disable">
                +91 9966567791
              </a>
            </p>
            <h4>Education</h4>
            <p>Bachelor of Technology</p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/Bhaskarkenny11"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href="https://linkedin.com/in/bhaskar-y-113b62192/"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Linkedin <MdArrowOutward />
            </a>
            <a
              href="https://www.instagram.com/bhaskar_kenny/"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Instagram <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Bhaskar Yerrolla</span>
            </h2>
            <h5>
              <MdCopyright /> 2025
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
