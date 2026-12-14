import projectList from "./projects.json";

// Cards live in projects.json so the update agent (see agent/README.md) can edit them.
export const projects = projectList;

export const categories = [
  { id: "all", name: "All Projects" },
  { id: "ai-ml", name: "AI & Machine Learning" },
  { id: "trading", name: "Quantitative Finance" },
  { id: "data-science", name: "Data Science" },
  { id: "software-dev", name: "Software Development" }
];

export const stats = {
  repositories: 37,
  categories: 4
};

// The homepage stat counts and About section tags both come from these lists.
export const programmingLanguages = [
  "Python", "TypeScript", "JavaScript", "Java", "Scala", "R", "Rust", "Solidity", "SQL"
];

export const spokenLanguages = [
  { flag: "🇺🇸", name: "English" },
  { flag: "🇮🇹", name: "Italian" },
  { flag: "🇪🇸", name: "Spanish" }
];
