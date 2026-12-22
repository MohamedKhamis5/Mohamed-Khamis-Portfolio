import FeaturedBtns from "./FeaturedBtns";
import FeaturedPData from "./FeaturedPData";
import FeaturedSkills from "./FeaturedSkills";

function Normal({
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
    <div className="flex h-full min-w-0 flex-col overflow-hidden rounded-xl bg-background shadow-sm">
      <img
        src={image}
        alt={`${title} project preview`}
        className="aspect-video w-full h-55 object-cover"
      />
      <div className="flex flex-1 flex-col gap-3 p-4 lg:p-5">
        <FeaturedPData title={title} description={description} />

        <FeaturedSkills skills={skills} />
        {(hasGithub || hasLiveDemo) && <hr className="mt-auto" />}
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

export default Normal;
