import hero from "../../assets/hero-image.webp";
import { GoDotFill } from "react-icons/go";

function Image() {
  return (
    <div className="bg-surface w-92 lg:w-100 md:w-85  rounded-2xl mt-30 h-120 p-6 md:order-2">
      <img src={hero} alt="MK" className="rounded-2xl lg:h-100 lg:w-98 md:h-98 md:w-85"   />
      <p className="mt-3 text-muted bg-background px-2 font-semibold text-xs py-1 rounded-2xl w-fit flex items-center gap-2">
        <GoDotFill color="#D5A46C" /> Frontend Developer
      </p>
    </div>
  );
}

export default Image;
