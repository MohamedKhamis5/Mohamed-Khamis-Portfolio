import { FaGithub } from "react-icons/fa";
import { VscLiveShare } from "react-icons/vsc";
function FeaturedBtns({hasGithub,hasLiveDemo,githubUrl,liveDemoUrl}) {
  return (
   <div className="flex flex-col md:flex-row gap-3">
          {hasGithub && (
            <a
              href={githubUrl}
              target="blank"
              className="w-full md:w-fit bg-surface text-xs lg:text-sm font-semibold border border-accent rounded-lg text-accent px-3 py-1.5 flex items-center justify-center gap-2"
            >
              <FaGithub /> Github Repo
            </a>
          )}
          {hasLiveDemo && (
            <a
              href={liveDemoUrl}
              target="blank"
              className="w-full md:w-fit bg-accent text-xs lg:text-sm font-semibold border border-surface rounded-lg text-surface px-3 py-1.5 flex items-center justify-center gap-2 "
            >
              <VscLiveShare /> Live Demo
            </a>
          )}
        </div>
  )
}

export default FeaturedBtns