function SkillCard({ category }) {
  const { icon, title, iconBg, iconColor, skills } = category;
  const Icon = icon;

  return (
    <div className="bg-surface flex flex-col gap-1.5 p-7 rounded-xl">
      <div className="flex items-center gap-3">
        <span
          className={`${iconColor} ${iconBg} w-10 h-10 rounded-xl flex items-center justify-center`}
        >
          <Icon />
        </span>
        <h2 className="text-primary text-lg md:text-xl font-semibold  ">
          {title}
        </h2>
      </div>
      <hr className="w-full text-primary my-5" />
      <div className="grid grid-cols-2 gap-1.5">
        {skills.map((skill) => {
          const SkillIcon = skill.icon;
          return (
            <p key={skill.id} className="flex items-center gap-2.5 mt-1">
              <span className="text-accent text-xs md:text-sm">
                <SkillIcon />
              </span>
              <span className="font-semibold text-sm md:text-base text-primary">
                {skill.name}
              </span>
            </p>
          );
        })}
      </div>
    </div>
  );
}

export default SkillCard;
