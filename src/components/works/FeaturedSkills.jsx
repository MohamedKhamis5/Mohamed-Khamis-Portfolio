

function FeaturedSkills({skills}) {
  return (
    <div className="flex gap-2 flex-wrap ">
    {skills?.map((skill) => (
            <span
              key={skill}
              className="text-[10px] lg:text-xs py-1 px-2 bg-surface border  border-[#D5A46C] rounded-2xl"
            >
              {skill}
            </span>
          ))}
        </div>
  )
}

export default FeaturedSkills