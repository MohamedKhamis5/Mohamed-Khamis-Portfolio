import { FaGithub, FaLinkedin } from "react-icons/fa";
import avatar from "../assets/mohamed-avatar-full-circle.webp";

const GITHUB = "https://github.com/MohamedKhamis5";
const LINKEDIN = "https://www.linkedin.com/in/mohamedkhamis5";

export default function Footer() {
  const year = new Date().getFullYear();
  const iconLink =
    "flex h-8 w-8 items-center justify-center rounded-full border border-[#ddd6c8] text-[#1f1f1c] transition hover:border-[#184e47] hover:text-[#184e47]";

  return (
    <footer className="grid w-full grid-cols-1 justify-items-center gap-3 bg-surface px-4 py-6 sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:px-20">
      <div className="flex items-center gap-3 sm:justify-self-start">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-semibold text-white">
          <img src={avatar} alt="" />
        </span>
        <span className="font-semibold text-[#1f1f1c]">Mohamed Khamis</span>
      </div>

      <p className="text-center text-xs text-[#5c5c57] sm:text-sm">
        © {year}{" "}
        <span className="font-semibold text-accent">Mohamed Khamis</span>. All
        rights reserved.
      </p>

      <div className="flex gap-3 sm:justify-self-end">
        <a
          href={GITHUB}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className={iconLink}
        >
          <FaGithub />
        </a>
        <a
          href={LINKEDIN}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className={iconLink}
        >
          <FaLinkedin />
        </a>
      </div>
    </footer>
  );
}
