import avatar from "../assets/mohamed-avatar-full-circle.webp";
import SocialLinks from "../components/SocialLinks";

export default function Footer() {
  const year = new Date().getFullYear();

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

      <SocialLinks className="sm:justify-self-end" />
    </footer>
  );
}
