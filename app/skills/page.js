
import {
  Code2,
  Server,
  Wrench,
  Sparkles,
} from "lucide-react";
import { skills } from "@/lib/data";

const icons = [Code2, Server, Wrench];

export default function SkillsPage() {
  return (
    <section className="skills-section">
      <div className="page-heading">
        <span className="section-eyebrow">MY EXPERTISE</span>
        <h1>
          Skills & <span>Technologies.</span>
        </h1>
        <p>
          Technologies and tools I use to bring ideas to life.
        </p>
      </div>

      <div className="skills-intro">
        <Sparkles size={21} />
        <p>
          Constantly learning, experimenting and improving my development
          skills to build better digital experiences.
        </p>
      </div>

      <div className="skills-grid">
        {skills.map((group, index) => {
          const Icon = icons[index];

          return (
            <div className="skill-card" key={group.category}>
              <div className="skill-card-heading">
                <div className="skill-category-icon">
                  <Icon size={23} />
                </div>

                <h2>{group.category}</h2>
              </div>

              <div className="skill-list">
                {group.items.map((skill) => (
                  <div className="skill-item" key={skill.name}>
                    <div className="skill-info">
                      <span>{skill.name}</span>
                      <span>{skill.level}%</span>
                    </div>

                    <div className="skill-track">
                      <div
                        className="skill-progress"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="skills-bottom">
        <h2>Always Growing. Always Building.</h2>
        <p>
          My goal is to keep expanding my technical knowledge and
          turn every new challenge into a learning opportunity.
        </p>
      </div>
    </section>
  );
}
