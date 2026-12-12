import "@/styles/index/socials-chips.css";

const SOCIALS = [
  {
    label: "GitHub",
    url: "https://github.com/ArenRedd",
    icon: <i className="fa-brands fa-github" />,
    social: "github",
  },
  {
    label: "Mail",
    url: "mailto:hello@anandram.me",
    icon: <i className="fa-regular fa-envelope" />,
    social: "email",
  },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/anandram-mohan/",
    icon: <i className="fa-brands fa-linkedin" />,
    social: "linkedin",
  },
  {
    label: "Instagram",
    url: "https://www.instagram.com/aren_redd/",
    icon: <i className="fa-brands fa-instagram" />,
    social: "instagram",
  },
  {
    label: "Blog",
    url: "https://arenredd.github.io/",
    icon: <i className="fa-solid fa-globe" />,
    social: "blog",
  },
  {
    label: "Cal.com",
    url: "https://cal.com/anand-ram-yxexfl",
    icon: <i className="fa-regular fa-calendar" />,
    social: "cal",
  },
  {
    label: "Dossier",
    url: "https://dossier.anandram.me",
    icon: <i className="fa-solid fa-terminal" />,
    social: "dossier",
  },
  {
    label: "Resume",
    url: "/assets/resume.pdf",
    icon: <i className="fa-regular fa-file-lines" />,
    social: "resume",
  },
];

export default function SocialsChips() {
  return (
    <div className="socials-chips item">
      {SOCIALS.map((s) => (
        <a
          key={s.label}
          href={s.url}
          target={s.url.startsWith("mailto") ? undefined : "_blank"}
          rel="noopener noreferrer"
          className="socials-chip"
          data-social={s.social}
        >
          {s.icon}
          <span>{s.label}</span>
        </a>
      ))}
    </div>
  );
}
