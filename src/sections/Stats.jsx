import Counter from "../components/Counter";
import Reveal from "../components/Reveal";
import { STATS } from "../data/siteData";
import "./Stats.css";

export default function Stats() {
  return (
    <section className="stats-section">
      <div className="container stats-grid">
        {STATS.map((stat, i) => (
          <Reveal as="div" delay={i + 1} key={stat.label} className="stat-item">
            <div className="stat-value">
              <Counter value={stat.value} suffix={stat.suffix} />
            </div>
            <div className="stat-label">{stat.label}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
