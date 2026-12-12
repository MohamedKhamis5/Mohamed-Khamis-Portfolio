import LeHead from "../components/learning/LeHead";
import ExCard from "../components/experience/ExCard";
import dam from "../assets/damietta-university.webp";

function Learning() {
    const uni = [
      {
        id: 1,
        title: "B.Sc. in Information Systems, Third Year (Level 3)",
        logo: dam,
        organization: "Damietta University — Faculty of Computers and Artificial Intelligence",
        description:
          "Third-year Information Systems student at the Faculty of Computers and Artificial Intelligence, Damietta University. My studies focus on software engineering, databases, and systems analysis, and I apply what I learn by building real projects and leading development teams.",
        skills: [
          "Web Development",
          "Machine Learning",
          "Logic Design",
          "Network Fundimentals",
          "Operating Systems",
          "Structure Programming",
          "Data Structure",
          "Intro to AI",
        ],
        date: "Sep 2024 - Dec 2028",
        yes:true,
      },]
  return (
     <div
      id="learning"
      className="  gap-6 lg:gap-10 min-h-100 bg-surface w-full py-8 px-7 md:px-10 lg:px-12 flex flex-col lg:flex-row"
    >
        <LeHead />
        <div className="flex gap-3">
            <div className="h-full w-0.5 bg-muted"></div>
            <div className="grid grid-cols-1  gap-3">
            {uni.map((learning) => (
              <ExCard key={learning.id} experience={learning} />
            ))}
      </div>
            
        </div>
        
    </div>
  )
}

export default Learning