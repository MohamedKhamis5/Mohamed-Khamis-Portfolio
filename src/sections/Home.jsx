import Image from "../components/Home/Image";
import MainInfo from "../components/Home/MainInfo";

function Home() {
  return (
    <div id="home" className="bg-background w-full py-4 px-2 md:px-4 lg:px-8 min-h-dvh flex flex-col gap-3 md:flex-row justify-center items-center">
      <Image />
      <MainInfo />
    </div>
  );
}

export default Home;
