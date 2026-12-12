import ExCard from "../components/experience/ExCard";
import EXHead from "../components/experience/ExHead"
import experiences from "../data/experience";
function Experience() {
  return (
     <div
      id="experience"
      className="  gap-6 lg:gap-10 min-h-100 bg-background w-full py-20 px-7 md:px-10 lg:px-12 flex flex-col lg:flex-row"
    >
        <EXHead />
        <div className="flex gap-3">
            <div className="h-full w-0.5 bg-muted"></div>
            <div className="grid grid-cols-1  gap-3">
        {experiences.map((experience) => {
          return <ExCard key={experience.id} experience={experience} />;
        })}
      </div>
            
        </div>
        
    </div>
  )
}

export default Experience