function Buttons() {
  return (
    <div className="flex flex-col md:flex-row justify-start gap-3 mt-3">
      <a
        href="#projects"
        className="block w-full md:w-fit p-3 text-center bg-accent text-white rounded-xl font-semibold text-sm tracking-wide transition duration-200 hover:scale-110"
      >
        Explore My Work
      </a>
      <a
        href="/Mohamed Khamis CV.pdf"
        download="Mohamed Khamis CV.pdf"
        className="block w-full p-3 md:w-fit text-center bg-surface text-primary border border-primary rounded-xl font-semibold text-sm tracking-wide transition duration-200 hover:scale-110"
      >
        Download CV
      </a>
    </div>
  );
}

export default Buttons;
