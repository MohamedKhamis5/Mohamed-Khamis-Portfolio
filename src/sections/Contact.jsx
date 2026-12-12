import ConHead from "../components/contact/ConHead";
import Formm from "../components/contact/Formm"
function Contact() {
  return (
    <div
      id="contact"
      className="flex flex-col lg:flex-row lg:items-center  gap-6 lg:gap-10 min-h-100 bg-background w-full py-14 px-7 md:px-10 lg:px-12"
    >
      <ConHead />
      <Formm />
     
    </div>
  );
  
}

export default Contact