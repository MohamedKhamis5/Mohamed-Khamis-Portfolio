import avatar from "../../assets/mohamed-avatar-full-circle.webp";

function Me() {
  return (
    <>
      <div className="flex items-center gap-1 lg:gap-4 md:gap-2.5">
        <img src={avatar} alt="MK" className="w-10 h-10 rounded-full" />
        <p className="text-primary font-semibold text-lg lg:text-xl">
          Mohamed Khamis
        </p>
      </div>
    </>
  );
}

export default Me;
