import Core from "../components/about/Core";
import Head from "../components/about/Head";
import Info from "../components/about/Info";

function About() {
  return (
    <div
      id="about"
      className="flex flex-col lg:flex-row lg:justify-center lg:items-center gap-6 lg:gap-10 min-h-100 bg-surface w-full py-20 px-7 md:px-10 lg:px-12 "
    >
      <Head />
      <div className="lg:w-200">
        <Info />
        <hr className="w-full my-5 text-primary" />
        <Core />
      </div>
    </div>
  );
}

export default About;
