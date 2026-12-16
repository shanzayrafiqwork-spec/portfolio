
import Link from "next/link";

import {
  Mail,
  MapPin,
  Code2,
  BriefcaseBusiness,
  Camera,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";

import { profile } from "@/lib/data";

const socialLinks = [
  {
    name: "GitHub",
    href: profile.github,
    icon: Code2,
    description: "Explore my code and projects",
  },
  {
    name: "LinkedIn",
    href: profile.linkedin,
    icon: BriefcaseBusiness,
    description: "Connect with me professionally",
  },
  {
    name: "Instagram",
    href: profile.instagram,
    icon: Camera,
    description: "Follow my updates",
  },
];


export default function ContactPage() {
  return (
    <section className="contact-section">
      <div className="page-heading">
        <span className="section-eyebrow">LET'S CONNECT</span>
        <h1>
          Get In <span>Touch.</span>
        </h1>
        <p>
          Have a project, opportunity or just want to say hello?
          I'd love to hear from you.
        </p>
      </div>

      <div className="contact-container">
        <div className="contact-main">
          <span className="contact-eyebrow">LET'S TALK</span>

          <h2>
            Let's build something <span>amazing</span> together.
          </h2>

          <p>
            I'm always open to discussing new projects, creative ideas
            and opportunities to grow as a developer.
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="contact-email"
          >
            <Mail size={20} />
            {profile.email}
            <ArrowUpRight size={18} />
          </a>

          <div className="contact-location">
            <MapPin size={19} />
            <div>
              <strong>Location</strong>
              <span>{profile.location}</span>
            </div>
          </div>

          <div className="contact-availability">
            <span className="status-dot"></span>
            Open to Opportunities
          </div>
        </div>

        <div className="contact-social-card">
          <h3>Find Me Online</h3>
          <p>Let's connect through my social platforms.</p>

          {socialLinks.map(({ name, href, icon: Icon, description }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social-link"
              key={name}
            >
              <div className="contact-social-icon">
                <Icon size={21} />
              </div>

              <div>
                <strong>{name}</strong>
                <span>{description}</span>
              </div>

              <ArrowUpRight size={18} />
            </a>
          ))}

          <div className="contact-message">
            <MessageCircle size={20} />
            <span>Looking forward to connecting with you!</span>
          </div>
        </div>
      </div>
    </section>
  );
}
