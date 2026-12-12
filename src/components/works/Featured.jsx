import FeaturedBtns from "./FeaturedBtns";
import FeaturedPData from "./FeaturedPData";
import FeaturedSkills from "./FeaturedSkills";

function Featured({
  index,
  title,
  description,
  image,
  liveDemoUrl,
  hasLiveDemo,
  githubUrl,
  hasGithub,
  skills,
}) {
  return (
    <div
      className={`flex flex-col lg:flex-row gap-2 lg:gap-25 lg:items-center lg:rounded-l-xl bg-background rounded-b-xl my-8 ${
        index % 2 === 1 ? "lg:flex-row-reverse" : ""
      }`}
    >
      <img src={image} alt="Project" className="md:h-80" />
      <div className="p-3 flex flex-col gap-2 lg:gap-3 lg:p-5">
        <FeaturedPData title={title} description={description} />

        <FeaturedSkills skills={skills} />
        <hr className="my-2" />
        <FeaturedBtns
          hasGithub={hasGithub}
          githubUrl={githubUrl}
          hasLiveDemo={hasLiveDemo}
          liveDemoUrl={liveDemoUrl}
        />
      </div>
    </div>
  );
}

export default Featured;
