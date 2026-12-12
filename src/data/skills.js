import { FaCode, FaServer, FaLayerGroup } from "react-icons/fa";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiPython,
  SiDart,
  SiGit,
  SiGithub,
} from "react-icons/si";

const skillCategories = [
  {
    id: 1,
    title: "Frontend Development",
    icon: FaCode,
    iconBg: "bg-[#e3efec]",
    iconColor: "text-[#1f5c4d]",
    skills: [
      { id: 1, name: "HTML5", icon: SiHtml5 },
      { id: 2, name: "CSS3", icon: SiCss },
      { id: 3, name: "JavaScript", icon: SiJavascript },
      { id: 4, name: "TypeScript", icon: SiTypescript },
      { id: 5, name: "React.js", icon: SiReact },
      { id: 6, name: "Tailwind CSS", icon: SiTailwindcss },
    ],
  },
  {
    id: 2,
    title: "Backend Development",
    icon: FaServer,
    iconBg: "bg-[#fbeadd]",
    iconColor: "text-[#9a5b2e]",
    skills: [
      { id: 1, name: "Node.js", icon: SiNodedotjs },
      { id: 2, name: "Express.js", icon: SiExpress },
      { id: 3, name: "MongoDB", icon: SiMongodb },
      { id: 4, name: "MySQL", icon: SiMysql },
    ],
  },
  {
    id: 3,
    title: "Other Technologies",
    icon: FaLayerGroup,
    iconBg: "bg-[#ece7dc]",
    iconColor: "text-[#5c5546]",
    skills: [
      { id: 1, name: "Python", icon: SiPython },
      { id: 2, name: "Dart", icon: SiDart },
      { id: 3, name: "Git", icon: SiGit },
      { id: 4, name: "GitHub", icon: SiGithub },
    ],
  },
];
export default skillCategories;
