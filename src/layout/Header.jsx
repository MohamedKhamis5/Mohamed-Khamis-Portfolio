import Me from "../components/header/Me";
import NavWithBtn from "../components/header/NavWithBtn";
function Header() {
  
  return (
    <div className="bg-surface w-full py-4 px-2 md:px-4 lg:px-8 fixed flex items-center justify-between">
      <Me />
     <NavWithBtn />
    </div>
  );
}

export default Header;
