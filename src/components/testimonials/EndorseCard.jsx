import { TbStarsFilled } from "react-icons/tb";
import { RiArrowRightUpLongLine } from "react-icons/ri";

function EndorseCard({words,name,position,url}) {
  return (
    <div className="flex flex-col gap-3 bg-background  p-10 rounded-2xl">
        <div className="text-accent text-base md:text-lg lg:text-xl"><TbStarsFilled /></div>
        <p className="text-text">{words}</p>
        <hr className="w-full bg-primary"/>
        <div className="flex justify-between items-center">
            <div className="flex flex-col gap-2">
                <h2 className="text-primary font-semibold text-base md:text-lg lg:text-xl">{name}</h2>
                <p className="text-muted text-xs md:text-sm lg:text-base">{position}</p>
            </div>
        <a
          href={url}
          target="blank"
          className="flex items-center gap-1 text-accent font-medium md:text-lg"
        >
           <RiArrowRightUpLongLine />
        </a>
        </div>
      </div>
  );
}

export default EndorseCard;
