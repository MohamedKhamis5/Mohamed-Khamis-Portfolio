function Buttons() {
  return (
    <div className="flex flex-col md:flex-row justify-start gap-3  mt-3 ">
      <button type="button">
        <a
          href="#projects"
          className="block w-full md:w-fit p-3 bg-accent text-white rounded-xl font-semibold text-sm tracking-wide"
        >
          Explore My Work
        </a>
      </button>
      <button type="button">
        <a
          href="../../../public/Mohamed_Khamis_CV (3).pdf"
          download
          className="block w-full p-3 md:w-fit bg-surface text-primary border border-primary rounded-xl font-semibold text-sm tracking-wide"
        >
          Download CV
        </a>
      </button>
    </div>
  );
}

export default Buttons;
