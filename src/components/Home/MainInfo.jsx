
import Buttons from "./Buttons";
import Connect from "./Connect";
import Data from "./Data";

function MainInfo() {

  return (
    <div className="px-7 flex flex-col gap-2 md:gap-4 lg:gap-5 mt-5 w-full md:mt-35">
      <Data />
      <Buttons />
      <hr className="w-full lg:w-[50%] my-5"/>
      <Connect />
    </div>
  );
}

export default MainInfo;
