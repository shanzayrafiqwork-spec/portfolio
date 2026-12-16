
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Download,
  Globe,
  BriefcaseBusiness,
  Camera,
  Code2,
  Sparkles,
} from "lucide-react";

import { profile } from "@/lib/data";


const socialLinks = [
  { icon: Code2, href: profile.github, label: "GitHub" },
  { icon: BriefcaseBusiness, href: profile.linkedin, label: "LinkedIn" },
  { icon: Camera, href: profile.instagram, label: "Instagram" },
];

export default function Home() {
  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-status">
            <span className="status-dot"></span>
            Available for Opportunities
          </div>

          <p className="hero-intro">
            <Sparkles size={17} /> HELLO, I'M
          </p>

          <h1>
            Shanzay
            <span> Rafiq.</span>
          </h1>

          <h2>
            Full-Stack <span>Web Developer</span>
          </h2>

          <p className="hero-description">
            I create modern, responsive and user-friendly digital experiences.
            Passionate about transforming ideas into powerful web applications
            with clean code and creative design.
          </p>

          <div className="hero-buttons">
            <Link href="/projects" className="primary-btn">
              Explore My Work <ArrowUpRight size={18} />
            </Link>

            <a href={profile.resume} download className="secondary-btn">
              Download CV <Download size={17} />
            </a>
          </div>

          <div className="hero-socials">
            <span>FOLLOW ME</span>
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
              >
                <Icon size={19} />
              </a>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-glow"></div>

          <div className="hero-image-frame">
            <div className="hero-image-inner">
              <Image
                src={profile.image}
                alt="Shanzay Rafiq"
                width={480}
                height={580}
                priority
                className="hero-profile-image"
              />
            </div>
          </div>

          <div className="floating-card code-card">
            <Code2 size={20} />
            <div>
              <strong>Clean Code</strong>
              <span>Built with passion</span>
            </div>
          </div>

          <div className="floating-card tech-card">
            <span>⚡</span>
            <div>
              <strong>MERN Stack</strong>
              <span>Modern Technologies</span>
            </div>
          </div>

          <div className="hero-circle circle-one"></div>
          <div className="hero-circle circle-two"></div>
        </div>
      </div>

      <div className="hero-bottom-label">
        <span>BASED IN KARACHI, PAKISTAN</span>
        <span>CREATIVE MIND • DEVELOPER</span>
      </div>
    </section>
  );
}
