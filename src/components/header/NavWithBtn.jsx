import { useEffect, useState } from "react";
import { FaBars } from "react-icons/fa6";
import MobileNav from "./MobileNav";
import Nav from "./Nav";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#certificates", label: "Certificates" },
  { href: "#contact", label: "Contact" },
];

function NavWithBtn() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");

  useEffect(() => {
    const updateActiveSection = () => {
      const { clientHeight, scrollHeight, scrollTop } = document.documentElement;

      if (scrollTop + clientHeight >= scrollHeight - 1) {
        setActiveSection(links[links.length - 1].href);
        return;
      }

      const activationPoint = window.innerHeight * 0.35;
      let currentSection = links[0].href;

      links.forEach(({ href }) => {
        const section = document.getElementById(href.slice(1));
        if (section && section.getBoundingClientRect().top <= activationPoint) {
          currentSection = href;
        }
      });

      setActiveSection(currentSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  const linkClass = (href) =>
    activeSection === href
      ? "font-semibold text-accent border-b md:border-b-2 text-center border-accent transition duration-200 hover:scale-110"
      : "font-medium text-muted transition duration-200 text-center hover:text-accent hover:scale-110";

  return (
    <>
    
      <div className="flex items-center gap-1  lg:gap-55">
        <a
          href="#contact"
          className="bg-accent text-white px-4 py-1 rounded-lg lg:text-sm lg:px-5 lg:py-1.5 font-semibold text-xs md:order-2 transition duration-200 hover:scale-110"
        >
          Let's Talk
        </a>
        <div
          className="bg-transparent text-primary w-11 h-11 flex justify-center items-center p-1 border-2 border-background rounded-full md:hidden"
          onClick={() => setOpen(!open)}
        >
          <FaBars />
        </div>
        <MobileNav
          open={open}
          setOpen={setOpen}
          linkClass={linkClass}
          links={links}
          setActiveSection={setActiveSection}
        />
        <Nav
          linkClass={linkClass}
          links={links}
          setActiveSection={setActiveSection}
        />
      </div>
    </>
  );
}

export default NavWithBtn;