function ExCard({ experience }) {
  const { title, logo, organization, description, skills, date, yes } =
    experience;
  return (
    <div
      className={` w-full p-4 flex flex-col gap-3 rounded-xl ${yes ? "bg-background" : "bg-surface"}`}
    >
      <div className="flex flex-wrap gap-x-6 gap-y-2 md:flex-nowrap">
        <img src={logo} alt="company" className="w-10 h-10 object-contain" />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <h1 className="text-primary text-base md:text-xl font-semibold tracking-tight">
            {organization}
          </h1>
          <h2 className="text-accent text-sm md:text-base font-medium">
            {title}
          </h2>
        </div>
        <div className="flex basis-full justify-end md:basis-auto md:justify-start">
          <div className="bg-background ml-2 px-3 py-0.5 text-xs md:text-sm lg:text-base flex items-center justify-center text-[#D5A46C] rounded-xl">
            {date}
          </div>
        </div>
      </div>
      <p className="text-muted text-sm md:text-base">{description}</p>
      <div className="flex gap-1 flex-wrap">
        {skills?.map((skill) => (
          <span
            key={skill}
            className="text-[10px]  lg:text-xs py-1 px-2 bg-surface border  border-[#D5A46C] rounded-2xl"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default ExCard;
