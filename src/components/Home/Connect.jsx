import { FaLinkedin,FaGithub } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
function Connect() {
  return (
    <div className="flex items-center gap-3">
        <p className="text-primary text-xs md:text-sm font-semibold tracking-wide lg:text-base">Connect : </p>
        <p className="flex items-center gap-1 text-xs md:text-smk font-semibold tracking-wide lg:text-base text-muted hover:text-primary transition duration-200 hover:scale-110"><FaLinkedin /><a target="blank" href="https://www.linkedin.com/in/mohamedkhamis5">Linkedin</a></p>
        <p className="flex items-center gap-1 text-xs md:text-smk font-semibold tracking-wide lg:text-base text-muted hover:text-primary transition duration-200 hover:scale-110"><FaGithub /><a target="blank" href="https://github.com/MohamedKhamis5">Github</a></p>
        <p className="flex items-center gap-1 text-xs md:text-smk font-semibold tracking-wide lg:text-base text-muted hover:text-primary transition duration-200 hover:scale-110"><MdEmail /><a target="blank" href="mailto:mohamedkhamis2576@gmail.com">Email</a></p>
      </div>
  )
}

export default Connect