import React from "react";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
  FaTelegramPlane,
} from "react-icons/fa";

import { MdEmail } from "react-icons/md";

import "./footer.css";

function FooterSection() {
  return (
    <section id="contact">
    <footer id="footer " className="tradeMetaFooterWrapperUnique">
      <div className="tradeMetaFooterGlowOneUnique"></div>
      <div className="tradeMetaFooterGlowTwoUnique"></div>

      <div className="tradeMetaFooterContainerUnique">
        <div className="tradeMetaFooterTopUnique">

          {/* LEFT */}
          <div className="tradeMetaFooterBrandUnique">

            <div className="tradeMetaFooterLogoWrapUnique">
              <img
                src="https://i.ibb.co/0jQ1ZQ8/logo.png"
                alt="Trade Meta"
                className="tradeMetaFooterLogoUnique"
              />

              <h2>TRADE META</h2>
            </div>

            <p className="tradeMetaFooterTextUnique">
              Trade Meta is your premium destination for seamless and
              secure online trading experiences powered by AI-driven
              technology and advanced automation systems.
            </p>

            <div className="tradeMetaFooterSocialWrapUnique">
              <h4>Follow Us On :</h4>

              <div className="tradeMetaFooterSocialIconsUnique">

                <a href="/">
                  <FaFacebookF />
                </a>

                <a href="/">
                  <FaInstagram />
                </a>

                <a href="/">
                  <FaYoutube />
                </a>

                <a href="/">
                  <FaWhatsapp />
                </a>

                <a href="/">
                  <FaTelegramPlane />
                </a>

              </div>
            </div>
          </div>

          {/* CENTER */}
          <div className="tradeMetaFooterSupportUnique">

            <h3>Support</h3>

            <a href="mailto:support@trademeta.io">
              support@trademeta.io
            </a>

            <p>
              Dedicated customer support available for all platform
              related queries and assistance.
            </p>

          </div>

          {/* RIGHT */}
          <div className="tradeMetaFooterSubscribeUnique">

            <h3>Subscribe</h3>

            <p>
              Subscribe to our newsletter for the latest updates,
              trading news and platform announcements.
            </p>

            <form className="tradeMetaFooterFormUnique">

              <input
                type="email"
                placeholder="Enter your email address"
              />

              <button type="submit">
                <MdEmail />
              </button>

            </form>

          </div>

        </div>

        {/* BOTTOM */}
        <div className="tradeMetaFooterBottomUnique">

          <p>
            © 2025 Trade Meta — All Rights Reserved
          </p>

         
        </div>
      </div>
    </footer>
    </section>
  );
}

export default FooterSection;