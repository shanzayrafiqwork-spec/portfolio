
import Link from "next/link";

import {
  Code2,
  BriefcaseBusiness,
  Camera,
  ArrowUpRight,
  Heart,
} from "lucide-react";


const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/shanzayrafiqwork-spec",
    icon: Code2,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/shanzay-rafiq-196619386",
    icon: BriefcaseBusiness,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/shan_zayrafiq",
    icon: Camera,
  },
];


const footerLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Skills", href: "/skills" },
  { name: "Projects", href: "/projects" },
  { name: "Certificates", href: "/certificates" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Link href="/" className="footer-logo">
            SR<span>.</span>
          </Link>
          <p>
            Building modern digital experiences with creativity,
            clean code and passion.
          </p>
        </div>

        <div className="footer-navigation">
          <h3>Explore</h3>
          {footerLinks.map((link) => (
            <Link href={link.href} key={link.name}>
              {link.name}
            </Link>
          ))}
        </div>

        <div className="footer-social">
          <h3>Connect With Me</h3>
          <p>Let's create something amazing together.</p>

          <div className="social-icons">
            {socialLinks.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
              >
                <Icon size={19} />
              </a>
            ))}
          </div>

          <Link href="/contact" className="footer-contact">
            Get in touch <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 SHANZAY RAFIQ. All rights reserved.</p>
        <p>
          Designed with <Heart size={14} className="heart-icon" /> and creativity.
        </p>
      </div>
    </footer>
  );
}
