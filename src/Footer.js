
import React from "react";
import "./Footer.css";
import Bhmi from './Bhmi.png';
import Rupay from './Rupay.png';
import Gpay from './Gpay.png'

const Footer = () => {
  function Handleclick(){
    alert("Thanks for Subcribe....❤️")
  }
  return (
    <footer className="footer">
      <div className="footer-newsletter">
        <h3>Join our newsletter</h3>
        <form className="newsletter-form">
          <input type="email" placeholder="Your email" required />
          <button type="submit" onClick={Handleclick}>Subscribe</button>
        </form>
        <label className="checkbox">
          <input type="checkbox"  />
          Yes, I would like to receive newsletters, and I have read and accepted
          the <a href="#">privacy policy</a>.
        </label>
        <p>
          The email address will naturally be cared for according to our strict{" "}
          <a href="#">Privacy Policy</a>.
        </p>
      </div>

      <div className="footer-sections">
        <div>
          <h4>Customer Support</h4>
          <p><em>Available from 09:00 to 21:00 IST</em></p>
          <p>📞 +91 8065821108</p>
          <p>📧 support@emma-sleep.in</p>
          <div className="social-icons">
            <a href="#"><i className="fab fa-facebook"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-youtube"></i></a>
          </div>
        </div>

        <div>
          <h4>Global Headquarters</h4>
          <p>Wilhelm-Leuschner-Straße,<br />78 Frankfurt Am Main 60329</p>
        </div>

        <div>
          <h4>India Office</h4>
          <p>
            Emma Sleep India Private Limited<br />
            A and B Myfair Garden Apts,<br />
            H No. 8-2-682/3, Road No 12, Banjara Hills,<br />
            Hyderabad, Telangana, India 500034<br />
            CIN U52100TG2020FTC142595
          </p>
        </div>

        <div>
          <h4>Manufactured by:</h4>
          <p>
            BetterSleep Solutions LLP<br />
            Killa No 40//21, Village Kami,<br />
            Ganaur Road, Sonipat, Haryana - 131001<br />
            Country of Origin - India
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025</p>
        <div className="footer-links">
          <a href="#">Legal Notice</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms and Conditions</a>
        </div>
        <div className="payment-icons">
          <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png" alt="Mastercard" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png" alt="Visa" />
          <img src= {Rupay} />
          <img src={Bhmi} alt="BHIM UPI" />
          <img src={Gpay} alt="Apple Pay" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
