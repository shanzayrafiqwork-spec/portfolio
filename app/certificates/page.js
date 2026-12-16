
import Image from "next/image";
import { Award, CalendarDays, ExternalLink } from "lucide-react";
import { certificates } from "@/lib/data";

export default function CertificatesPage() {
  return (
    <section className="certificates-section">
      <div className="page-heading">
        <span className="section-eyebrow">MY ACHIEVEMENTS</span>
        <h1>
          Certificates & <span>Recognition.</span>
        </h1>
        <p>
          My learning milestones, certifications and hackathon achievements.
        </p>
      </div>

      <div className="certificate-grid">
        {certificates.map((certificate) => (
          <article className="certificate-card" key={certificate.id}>
            <div className="certificate-image">
              <Image
                src={certificate.image}
                alt={certificate.title}
                fill
                sizes="(max-width: 750px) 100vw, 50vw"
                style={{
                  objectFit: "cover",
                  objectPosition: "center",
                }}
              />
            </div>

            <div className="certificate-info">
              <div className="certificate-title">
                <div className="certificate-icon">
                  <Award size={22} />
                </div>

                <div>
                  <span className="certificate-type">
                    CERTIFICATE
                  </span>
                  <h3>{certificate.title}</h3>
                </div>
              </div>

              <p>{certificate.subtitle}</p>

              <div className="certificate-meta">
                <span>{certificate.organization}</span>
                <span>
                  <CalendarDays size={14} />
                  {certificate.year}
                </span>
              </div>

              <a
                href={certificate.image}
                target="_blank"
                rel="noopener noreferrer"
                className="certificate-view"
              >
                View Original <ExternalLink size={15} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
