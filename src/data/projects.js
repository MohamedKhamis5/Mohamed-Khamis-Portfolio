import maharti from "../assets/maharti.webp";
import movieApp from "../assets/movie-app.webp";
import taskflow from "../assets/taskflow.webp";
import equipcare from "../assets/equicare.webp";
import startline from "../assets/start-line-small.webp";
import calculator from "../assets/calculator.webp";
import converter from "../assets/currency-converter.webp";
import invitation from "../assets/wedding-invitation.webp";


const projects = [
  {
    id: 1,
    title: "Maharti",
    description:
      "A home-services platform for booking trusted professionals for plumbing, electrical work, carpentry, and home maintenance.",
    image: maharti,
    skills: ["React.js", "React Router", "JavaScript", "Tailwind"],
    featured: true,
    hasGithub: true,
    githubUrl: "https://github.com/MohamedKhamis5/Local-Services-Platform",
    hasLiveDemo: true,
    liveDemoUrl: "https://maharty-self.vercel.app/",
  },
  {
    id: 2,
    title: "Movie Explorer",
    description:
      "A movie explorer powered by the TMDB API, with featured movies, ratings, favourites, and detailed movie pages.",
    image: movieApp,
    skills: ["React.js", "React Router", "JavaScript", "Tailwind", "Axios"],
    featured: true,
    hasGithub: true,
    githubUrl: "https://github.com/MohamedKhamis5/Movie-App",
    hasLiveDemo: true,
    liveDemoUrl: "https://movie-app-opal-kappa-67.vercel.app/",
  },
  {
    id: 3,
    title: "Task Flow",
    description:
      "A task management dashboard to add tasks, track pending and completed work, and monitor overall progress.",
    image: taskflow,
    skills: ["React.js", "React Router", "JavaScript", "Tailwind"],
    featured: true,
    hasGithub: true,
    githubUrl: "https://github.com/MohamedKhamis5/To-Do-List",
    hasLiveDemo: true,
    liveDemoUrl: "https://to-do-list-three-ebon-66.vercel.app/",
  },
  {
    id: 4,
    title: "Equip Care",
    description:
      "An equipment management dashboard for tracking devices, maintenance requests, technician workload, and repair-or-replace decisions.",
    image: equipcare,
    skills: ["React.js", "React Router", "TypeScript", "Tailwind"],
    featured: false,
    hasGithub: true,
    githubUrl: "https://github.com/MohamedKhamis5/Equip-Care",
    hasLiveDemo: true,
    liveDemoUrl: "https://equip-care-production.up.railway.app/login",
  },
  {
    id: 5,
    title: "Start Line",
    description:
      "An internship board with live search, category and location filters, and dynamic detail pages for every opportunity.",
    image: startline,
    skills: ["React.js", "React Router", "JavaScript", "Tailwind"],
    featured: false,
    hasGithub: true,
    githubUrl: "https://github.com/MohamedKhamis5/Start-Line",
    hasLiveDemo: true,
    liveDemoUrl: "https://start-line-psi.vercel.app/",
  },
  {
    id: 6,
    title: "Calculator",
    description:
      "A clean calculator app for basic arithmetic operations, with a simple keypad and an easy-to-read display.",
    image: calculator,
    skills: ["HTML", "CSS", "JavaScript"],
    featured: false,
    hasGithub: false,
    githubUrl: "",
    hasLiveDemo: false,
    liveDemoUrl: "",
  },

  {
    id: 7,
    title: "Currency Converter",
    description:
      "A real-time currency converter that calculates exchange rates between currencies with a clean, responsive interface.",
    image: converter,
    skills: ["HTML", "CSS", "JavaScript"],
    featured: false,
    hasGithub: false,
    githubUrl: "",
    hasLiveDemo: false,
    liveDemoUrl: "",
  },
  {
    id: 8,
    title: "Digital Invitation",
    description:
      "An elegant Arabic wedding invitation page with a golden design, the couple's names, the wedding date, and an opening interaction.",
    image: invitation,
    skills: ["HTML", "CSS", "JavaScript"],
    featured: false,
    hasGithub: true,
    githubUrl: "https://github.com/MohamedKhamis5/Digital-Invitation",
    hasLiveDemo: true,
    liveDemoUrl: "https://digital-invitation-zs.vercel.app/",
  },
];
export default projects;
