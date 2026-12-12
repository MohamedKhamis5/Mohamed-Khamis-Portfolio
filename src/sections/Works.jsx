import Featured from "../components/works/Featured";
import Normal from "../components/works/Normal";
import WkHead from "../components/works/WkHead";
import projects from "../data/projects";
function Works() {
  const featured = projects.filter((project) => project.featured);
  const normal = projects.filter((project) => !project.featured);
  return (
    <div
      id="projects"
      className="  gap-6 lg:gap-10 min-h-100 bg-surface w-full py-14 px-7 md:px-10 lg:px-12 "
    >
      <WkHead />
      {featured.map((feature, index) => (
        <Featured key={feature.id} index={index} {...feature} />
      ))}
      <hr className="w-full bg-primary" />
      <h1 className="text-primary font-semibold text-xl tracking-tight md:text-2xl lg:text-3xl my-7">
        More Projects
      </h1>
      <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
        {normal.map((norm, index) => (
          <Normal key={norm.id} index={index} {...norm} />
        ))}
      </div>
    </div>
  );
}

export default Works;
