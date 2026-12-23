import {
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  threejs,
} from "../assets";

export const navLinks = [
  { id: "work", title: "Work" },
  { path: "/blogs", title: "Writing" },
  { id: "about", title: "About" },
  { id: "experience", title: "Experience" },
  { id: "contact", title: "Contact" },
];

const services = [
  {
    title: "Web development",
    description: "Accessible React applications built with clean component boundaries and predictable state.",
  },
  {
    title: "Mobile apps with React Native",
    description: "Cross-platform iOS and Android products that feel native and share core logic.",
  },
  {
    title: "Backend and APIs",
    description: "Node services, relational schemas and authentication layers designed to stay maintainable.",
  },
  {
    title: "Technical writing",
    description: "Long-form notes on architecture trade-offs, system design and pragmatic engineering.",
  },
];

const technologies = [
  {
    name: "HTML",
    icon: html,
  },
  {
    name: "CSS",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node.js",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three.js",
    icon: threejs,
  },
  {
    name: "Git",
    icon: git,
  },
  {
    name: "Figma",
    icon: figma,
  },
  {
    name: "Docker",
    icon: docker,
  },
];

export { services, technologies };
