import { useState } from "react";
import { FiPlus } from "react-icons/fi";
import Reveal from "../components/Reveal";
import { FAQ as FAQ_ITEMS } from "../data/siteData";
import "./FAQ.css";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section faq-section" id="faq">
      <div className="container faq-container">
        <Reveal as="div" className="section-head">
          <div className="eyebrow" style={{ marginInline: "auto" }}>Perguntas Frequentes</div>
          <h2 className="section-title">
            Tudo o que você precisa <span className="gradient-text">saber</span>.
          </h2>
        </Reveal>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <Reveal as="div" delay={(i % 5) + 1} key={item.q} className={`faq-item ${isOpen ? "faq-item-open" : ""}`}>
                <button
                  className="faq-question"
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                >
                  <span>{item.q}</span>
                  <FiPlus className="faq-toggle-icon" size={18} />
                </button>
                <div className="faq-answer">
                  <p>{item.a}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
