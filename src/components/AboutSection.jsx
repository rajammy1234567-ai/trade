import React from "react";
import "./about.css";

function AboutSection() {
  return (
    <section id="about" className="tradeMetaAboutWrapperUnique">
      <div className="tradeMetaAboutBlurOneUnique"></div>
      <div className="tradeMetaAboutBlurTwoUnique"></div>

      <div className="tradeMetaAboutContainerUnique">
        <div className="tradeMetaAboutTopUnique">
          <span className="tradeMetaAboutBadgeUnique">
            🚀 About Trade Meta
          </span>

          <h2 className="tradeMetaAboutTitleUnique">
            Trade Meta Profile
          </h2>

          <p className="tradeMetaAboutSubtitleUnique">
            Revolutionizing crypto trading and mining with advanced
            AI-powered technology.
          </p>
        </div>

        <div className="tradeMetaAboutGridUnique">
          <div className="tradeMetaAboutImageBoxUnique">
            <div className="tradeMetaAboutImageGlowUnique"></div>

            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSj2HbTRw0kwvNeF04HvInaL48b6zUsBgEEZw&s"
              alt="Trade Meta"
              className="tradeMetaAboutImageUnique"
            />

            <div className="tradeMetaAboutFloatingCardUnique tradeMetaAboutCardOneUnique">
              🤖 AI Trading
            </div>

            <div className="tradeMetaAboutFloatingCardUnique tradeMetaAboutCardTwoUnique">
              💹 Arbitrage
            </div>
          </div>

          <div className="tradeMetaAboutContentUnique">
            <p className="tradeMetaAboutTextUnique">
              Trade Meta is at the forefront of the crypto trading and
              mining revolution, leveraging cutting-edge AI technology
              to deliver unparalleled arbitrage trading and mining
              solutions.
            </p>

            <p className="tradeMetaAboutTextUnique">
              Launched on May 30, 2024, Trade Meta is designed to
              provide users with the tools they need to navigate the
              dynamic world of cryptocurrency with confidence and ease.
            </p>

            <div className="tradeMetaMissionBoxUnique">
              <h3 className="tradeMetaMiniTitleUnique">
                🎯 Our Mission
              </h3>

              <p>
                Our mission is to democratize access to advanced crypto
                trading and mining strategies, enabling users of all
                levels to maximize profits while minimizing risk.
              </p>
            </div>

            <div className="tradeMetaFeatureGridUnique">
              <div className="tradeMetaFeatureBoxUnique">
                <div className="tradeMetaFeatureIconUnique">🤖</div>
                <h4>Advanced AI Technology</h4>
                <p>
                  Powerful AI analyzes market trends and executes
                  smart trades automatically.
                </p>
              </div>

              <div className="tradeMetaFeatureBoxUnique">
                <div className="tradeMetaFeatureIconUnique">📈</div>
                <h4>Arbitrage Trading</h4>
                <p>
                  Profit from market price differences with advanced
                  automated trading strategies.
                </p>
              </div>

              <div className="tradeMetaFeatureBoxUnique">
                <div className="tradeMetaFeatureIconUnique">⛏️</div>
                <h4>Efficient Mining</h4>
                <p>
                  High-performance mining systems built for maximum
                  efficiency and profitability.
                </p>
              </div>

              <div className="tradeMetaFeatureBoxUnique">
                <div className="tradeMetaFeatureIconUnique">🔒</div>
                <h4>Secure Platform</h4>
                <p>
                  Enterprise-level security protects your assets and
                  personal information.
                </p>
              </div>
            </div>

            <button className="tradeMetaAboutBtnUnique">
              Explore Platform
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;