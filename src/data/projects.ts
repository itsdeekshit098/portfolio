import { IProjectItem, ProjectType, RepoType } from "@/types";

const projects: IProjectItem[] = [
  {
    id: "portfolio-website",
    title: "Portfolio Website",
    description:
      "This repository contains the source code for a portfolio website built using Next.js and Sass.",
    icon: "/skills/nextjs.png",
    repoType: RepoType.Public,
    projectType: ProjectType.Personal,
    githubUrl: "https://github.com/itsdeekshit098/portfolio.git",
    url: "https://www.deekshithreddy.dev/",
    tags: ["Next.js", "Sass", "Web Development"],
  },
  {
    id: "srisrinivasa-transport",
    title: "Srisrinivasa Transport Website",
    description:
      "A full-stack transport management platform built with Next.js, Spring Boot, and PostgreSQL. The system allows users to view and manage bus records, with a responsive frontend and a robust backend API for seamless data handling.",
    icon: "/skills/springboot.png",
    repoType: RepoType.Public, 
    projectType: ProjectType.Personal,
    githubUrl: "https://github.com/itsdeekshit098/srisrinivasalogistics", // replace with actual repo URL
    tags: ["Spring Boot", "PostgreSQL", "Web Development"],
},
   {
    id: "lootwith-card",
    title: "LootWith Card",
    description:
      "A platform that allows users to search for specific credit cards and view a list of nearby card holders sorted by location. Users can then contact the card holders to use their cards for claiming offers on e-commerce platforms.",
    icon: "/skills/nextjs.png",
    repoType: RepoType.Public, 
    projectType: ProjectType.Personal,
    githubUrl: "https://github.com/itsdeekshit098/lootwithcard",
    tags: ["Full Stack", "Next.js", "TypeScript", "Web Development", "Credit Card Sharing"],
}
];
export default projects;
