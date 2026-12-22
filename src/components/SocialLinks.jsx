import { FaGithub, FaLinkedin } from "react-icons/fa";

const SOCIAL_LINKS = [
  {
    href: "https://github.com/MohamedKhamis5",
    label: "GitHub",
    Icon: FaGithub,
  },
  {
    href: "https://www.linkedin.com/in/mohamedkhamis5",
    label: "LinkedIn",
    Icon: FaLinkedin,
  },
];

const iconLinkClass =
  "flex h-8 w-8 items-center justify-center rounded-full border border-[#ddd6c8] text-[#1f1f1c] transition hover:border-[#184e47] hover:text-[#184e47]";

/**
 * Renders GitHub and LinkedIn icon links matching the footer styling.
 */
export default function SocialLinks({ className = "" }) {
  return (
    <div className={`flex gap-3 ${className}`.trim()}>
      {SOCIAL_LINKS.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className={iconLinkClass}
        >
          <Icon />
        </a>
      ))}
    </div>
  );
}
