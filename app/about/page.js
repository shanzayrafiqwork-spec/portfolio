
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  GraduationCap,
  Lightbulb,
  Rocket,
} from "lucide-react";
import { profile } from "@/lib/data";

const highlights = [
  {
    icon: Code2,
    title: "Development",
    description: "Building responsive and modern web applications.",
  },
  {
    icon: Lightbulb,
    title: "Creative Thinking",
    description: "Turning ideas and challenges into practical solutions.",
  },
  {
    icon: Rocket,
    title: "Continuous Learning",
    description: "Exploring new technologies and improving every day.",
  },
  {
    icon: GraduationCap,
    title: "Education",
    description: "Web & App Development at Saylani Mass IT Training.",
  },
];

export default function AboutPage() {
  return (
    <section className="about-section">
      <div className="page-heading">
        <span className="section-eyebrow">GET TO KNOW ME</span>
        <h1>
          About <span>Me.</span>
        </h1>
        <p>A little introduction about my journey and passion for development.</p>
      </div>

      <div className="about-container">
        <div className="about-main-card">
          <span className="about-label">WHO I AM</span>

          <h2>
            I'm <span>{profile.name}</span>, a passionate Web Developer.
          </h2>

          <p>
            I'm an aspiring Full-Stack Web Developer based in{" "}
            {profile.location}. I enjoy creating clean, modern and
            user-friendly websites that solve real-world problems.
          </p>

          <p>
            My development journey includes working with HTML, CSS,
            JavaScript, React, Next.js, Node.js, Express.js and MongoDB.
            I have also worked on projects involving authentication,
            database integration and service-booking workflows.
          </p>

          <p>
            I'm continuously learning, improving my skills and looking
            forward to building meaningful digital experiences.
          </p>

          <Link href="/contact" className="primary-btn about-cta">
            Let's Connect <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="about-highlights">
          {highlights.map(({ icon: Icon, title, description }) => (
            <div className="about-highlight-card" key={title}>
              <div className="about-icon">
                <Icon size={23} />
              </div>

              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="about-bottom">
        <div>
          <span>MY APPROACH</span>
          <h2>Learn. Build. Improve. Repeat.</h2>
        </div>
        <p>
          Every project is an opportunity to learn something new,
          write better code and create a better user experience.
        </p>
      </div>
    </section>
  );
}
