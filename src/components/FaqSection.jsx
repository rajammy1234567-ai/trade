import React, { useState } from "react";
import "./faq.css";

const tradeMetaFaqDataUnique = [
  {
    question: "What is Trade Meta?",
    answer:
      "Trade Meta is an AI-powered trading platform designed to help users access smart tools, analytics, automation, and crypto trading solutions.",
  },
  {
    question: "How do I register on Trade Meta?",
    answer:
      "Click the Sign In or Get Started button, fill in your basic details, verify your account, and follow the onboarding steps.",
  },
  {
    question: "How does Trade Meta work?",
    answer:
      "Trade Meta uses AI tools, real-time data, and automation systems to help users analyze market opportunities and manage trading activities.",
  },
  {
    question: "Is there a registration or service fee?",
    answer:
      "Fee details depend on the selected plan or service. Users should always check the latest pricing before starting.",
  },
  {
    question: "Who can use Trade Meta?",
    answer:
      "Anyone interested in smart trading tools, crypto analytics, and automated solutions can use Trade Meta, subject to local laws and platform terms.",
  },
  {
    question: "What data do I need to provide?",
    answer:
      "You may need to provide your name, email, phone number, and verification details depending on your account level.",
  },
  {
    question: "How does Trade Meta handle deposits and withdrawals?",
    answer:
      "Deposits and withdrawals are handled through supported payment or crypto channels. Processing time may vary based on network and verification status.",
  },
  {
    question: "Is my data secure on Trade Meta?",
    answer:
      "Trade Meta uses security-focused practices to help protect user data, account access, and platform activity.",
  },
  {
    question: "Who is responsible for the legality of the trading services I connect?",
    answer:
      "Users are responsible for making sure their trading activity and connected services follow the laws and regulations of their region.",
  },
  {
    question: "Do I need KYC to use Trade Meta?",
    answer:
      "Some services may require KYC verification depending on compliance rules, withdrawal limits, or connected trading services.",
  },
  {
    question: "How are referral commissions calculated and paid?",
    answer:
      "Referral commissions are usually calculated based on eligible activity from referred users and paid according to the platform referral policy.",
  },
  {
    question: "How do I get support or report an issue?",
    answer:
      "You can contact support through the Contact page, help desk, or official support channel provided by Trade Meta.",
  },
  {
    question: "Legal and compliance disclaimer",
    answer:
      "Trading involves risk. Trade Meta does not guarantee profits. Users should understand the risks and follow applicable laws before using trading services.",
  },
];

function FaqSection() {
  const [activeFaqUnique, setActiveFaqUnique] = useState(null);

  const toggleFaqUnique = (index) => {
    setActiveFaqUnique(activeFaqUnique === index ? null : index);
  };

  return (
    <section id="faq" className="tradeMetaFaqWrapperUnique">
      <div className="tradeMetaFaqGlowOneUnique"></div>
      <div className="tradeMetaFaqGlowTwoUnique"></div>

      <div className="tradeMetaFaqContainerUnique">
        <div className="tradeMetaFaqHeaderUnique">
          <span className="tradeMetaFaqBadgeUnique">Faq</span>

          <h2 className="tradeMetaFaqTitleUnique">
            Frequently Asked Questions
          </h2>

          <p className="tradeMetaFaqSubtitleUnique">
            Everything you need to know about Trade Meta, registration,
            security, compliance, and platform support.
          </p>
        </div>

        <div className="tradeMetaFaqGridUnique">
          {tradeMetaFaqDataUnique.map((item, index) => (
            <div
              className={`tradeMetaFaqItemUnique ${
                activeFaqUnique === index ? "tradeMetaFaqItemActiveUnique" : ""
              }`}
              key={index}
            >
              <button
                className="tradeMetaFaqQuestionUnique"
                onClick={() => toggleFaqUnique(index)}
              >
                <span>{item.question}</span>
                <span className="tradeMetaFaqIconUnique">
                  {activeFaqUnique === index ? "−" : "+"}
                </span>
              </button>

              <div className="tradeMetaFaqAnswerWrapUnique">
                <p className="tradeMetaFaqAnswerUnique">{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        className="tradeMetaFaqBackTopUnique"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑
      </button>
    </section>
  );
}

export default FaqSection;