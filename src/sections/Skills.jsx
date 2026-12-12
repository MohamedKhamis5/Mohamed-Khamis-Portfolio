import SkHead from "../components/skills/SkHead";
import SkillCard from "../components/skills/SkillCard";
import skillCategories from "../data/skills";

function Skills() {
  return (
    <div
      id="skills"
      className="  gap-6 lg:gap-10 min-h-100 bg-background w-full py-12 px-7 md:px-10 lg:px-12 "
    >
        <SkHead />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {skillCategories.map((category) => {
          return <SkillCard key={category.id} category={category} />;
        })}
      </div>
    </div>
  );
}

export default Skills;
