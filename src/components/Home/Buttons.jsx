function Buttons() {
  return (
    <div className="flex flex-col md:flex-row justify-start gap-3  mt-3 ">
      <button type="button">
        <a
          href="#projects"
          className="block w-full md:w-fit p-3 bg-accent text-white rounded-xl font-semibold text-sm tracking-wide transition duration-200 hover:scale-110"
        >
          Explore My Work
        </a>
      </button>
      <button type="button">
        <a
          href="/public/Mohamed Khamis CV.pdf"
          download
          className="block w-full p-3 md:w-fit bg-surface text-primary border border-primary rounded-xl font-semibold text-sm tracking-wide transition duration-200 hover:scale-110"
        >
          Download CV
        </a>
      </button>
    </div>
  );
}

export default Buttons;
