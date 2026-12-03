import {
  faFigma,
  faGithub,
  faGitAlt,
  faHtml5,
  faJava,
  faJs,
  faNodeJs,
  faReact,
  faCss3Alt,
} from "@fortawesome/free-brands-svg-icons";
import {
  faCode,
  faDatabase,
  faLeaf,
  faPlug,
  faServer,
  faWind,
} from "@fortawesome/free-solid-svg-icons";
import {
  FaCubes,
  FaBrain,
  FaChartLine,
  FaNetworkWired,
  FaProjectDiagram,
  FaServer,
  FaSitemap,
} from "react-icons/fa";
import {
  SiFastapi,
  SiGithubactions,
  SiGooglegemini,
  SiHuggingface,
  SiPython,
  SiRedis,
  SiTypescript,
} from "react-icons/si";

const techStack = [
  {
    name: "Languages",
    accent: "#F59E0B",
    items: [
      { name: "JavaScript", icon: faJs, color: "#F7DF1E", iconSet: "fontawesome" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Java", icon: faJava, color: "#ED8B00", iconSet: "fontawesome" },
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "C++", icon: faCode, color: "#659AD2", iconSet: "fontawesome" },
    ],
  },
  {
    name: "Frontend",
    accent: "#38BDF8",
    items: [
      { name: "React", icon: faReact, color: "#61DAFB", iconSet: "fontawesome" },
      { name: "HTML5", icon: faHtml5, color: "#E34F26", iconSet: "fontawesome" },
      { name: "CSS3", icon: faCss3Alt, color: "#1572B6", iconSet: "fontawesome" },
      { name: "Tailwind CSS", icon: faWind, color: "#06B6D4", iconSet: "fontawesome" },
    ],
  },
  {
    name: "Backend",
    accent: "#34D399",
    items: [
      { name: "Node.js", icon: faNodeJs, color: "#339933", iconSet: "fontawesome" },
      { name: "Express.js", icon: faServer, color: "#D6D6D6", iconSet: "fontawesome" },
      { name: "FastAPI", icon: SiFastapi, color: "#009688" },
      { name: "REST APIs", icon: faPlug, color: "#9CA3AF", iconSet: "fontawesome" },
    ],
  },
  {
    name: "Database",
    accent: "#A78BFA",
    items: [
      { name: "MongoDB", icon: faLeaf, color: "#47A248", iconSet: "fontawesome" },
      { name: "SQL", icon: faDatabase, color: "#4F9DD9", iconSet: "fontawesome" },
    ],
  },
  {
    name: "AI & ML",
    accent: "#FB7185",
    items: [
      { name: "Google Gemini", icon: SiGooglegemini, color: "#8E75FF" },
      { name: "Hugging Face", icon: SiHuggingface, color: "#FFD21E" },
      { name: "Machine Learning", icon: FaBrain, color: "#FB7185" },
      { name: "ML Algorithms", icon: FaChartLine, color: "#FB7185" },
    ],
  },
  {
    name: "Tools & DevOps",
    accent: "#7C5CFF",
    items: [
      { name: "Git", icon: faGitAlt, color: "#F05032", iconSet: "fontawesome" },
      { name: "GitHub", icon: faGithub, color: "#F4F4F5", iconSet: "fontawesome" },
      { name: "GitHub Actions", icon: SiGithubactions, color: "#2088FF" },
      { name: "VS Code", icon: faCode, color: "#007ACC", iconSet: "fontawesome" },
      { name: "Figma", icon: faFigma, color: "#F24E1E", iconSet: "fontawesome" },
    ],
  },
  {
    name: "Concepts",
    accent: "#2DD4BF",
    items: [
      { name: "Data Structures", icon: FaSitemap, color: "#2DD4BF" },
      { name: "OOP", icon: FaCubes, color: "#2DD4BF" },
      { name: "System Design", icon: FaProjectDiagram, color: "#2DD4BF" },
      { name: "Microservices", icon: FaNetworkWired, color: "#2DD4BF" },
      { name: "Distributed Systems", icon: FaServer, color: "#2DD4BF" },
      { name: "Redis", icon: SiRedis, color: "#D82C20" },
    ],
  },
];

export default techStack;
