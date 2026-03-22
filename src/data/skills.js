import {
  FaGitAlt,
  FaHtml5,
  FaJava,
  FaJsSquare,
  FaLinux,
  FaPython,
  FaReact,
} from 'react-icons/fa';
import {
  SiCplusplus,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiNumpy,
  SiOpenai,
  SiPandas,
  SiPostgresql,
  SiPostman,
  SiRedis,
  SiScikitlearn,
  SiTensorflow,
  SiTypescript,
  SiVercel,
} from 'react-icons/si';

export const skillGroups = [
  {
    title: 'Languages',
    items: [
      { name: 'C / C++', icon: SiCplusplus },
      { name: 'Java', icon: FaJava },
      { name: 'Python', icon: FaPython },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'HTML / CSS', icon: FaHtml5 },
      { name: 'SQL', icon: FaJsSquare },
    ],
  },
  {
    title: 'Technologies',
    items: [
      { name: 'React.js', icon: FaReact },
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Express.js', icon: SiExpress },
      { name: 'FastAPI', icon: SiFastapi },
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'Redis', icon: SiRedis },
    ],
  },
  {
    title: 'Tools',
    items: [
      { name: 'Git', icon: FaGitAlt },
      { name: 'Docker', icon: SiDocker },
      { name: 'Linux', icon: FaLinux },
      { name: 'Postman', icon: SiPostman },
      { name: 'Vercel', icon: SiVercel },
      { name: 'OpenAI API', icon: SiOpenai },
    ],
  },
  {
    title: 'Data Science & ML',
    items: [
      { name: 'TensorFlow', icon: SiTensorflow },
      { name: 'Scikit-learn', icon: SiScikitlearn },
      { name: 'Pandas', icon: SiPandas },
      { name: 'NumPy', icon: SiNumpy },
    ],
  },
];

export const progressSkills = [
  { name: 'Problem Solving', value: 92 },
  { name: 'MERN Stack', value: 87 },
  { name: 'Backend Development', value: 84 },
  { name: 'Machine Learning', value: 80 },
  { name: 'API Design', value: 82 },
  { name: 'DSA', value: 89 },
  { name: 'System Building', value: 85 },
];
