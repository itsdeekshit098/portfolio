import { IExperienceItem } from "@/types";

const experiences: IExperienceItem[] = [
  {
    designation: "Associate Software Development Intern",
    company: "MAERSK",
    startDate: "OCT 2024",
    isCurrentJob: true,
    location: "Bengalure, India",
    description: [
  "Built and maintained Java Spring Boot backend services with clean, scalable code, including unit tests, Excel/CSV generation, and business logic for contracts, quotes, and surcharge handling.",
  "Developed interactive frontend interfaces using Next.js and React, creating reusable components, handling state management, and integrating APIs.",
  "Collaborated with cross-functional teams to ensure seamless data flow between backend services and frontend applications.",
  "Applied best practices like SRP, builder patterns, and modular architecture to deliver maintainable, high-quality code."
],
  },
  {
    designation: "Full Stack Intern",
    company: "LootWithCard",
    startDate: "Aug 2024",
    endDate: "Oct 2024",
    isCurrentJob: false,
    location: "Remote",
    description: [
  "Developed full-stack features for LootWithCard, enabling users to add and discover credit cards based on location and availability.",
  "Built and maintained REST APIs with Java Spring Boot for card listings, user authentication, requests, and proximity-based search functionality.",
  "Implemented responsive frontend interfaces using Next.js, including dashboards, search results",
  "Integrated geolocation-based sorting, distance calculations, and ranking logic to show nearby available cards with availability signals."
]
,
  },
  {
    designation: "Frontend Developer Intern",
    company: "SS LOGISTICS",
    startDate: "May 2024",
    endDate: "Jul 2024",
    isCurrentJob: false,
    location: "Remote",
    description: [
      "Develop responsive and interactive user interfaces using Next.js and React.",
      "Implement reusable components and maintain a clean, scalable codebase.",
      "Integrate APIs and manage frontend state using modern libraries and tools.",
      "Optimize application performance and ensure cross-browser compatibility.",
      "Collaborate with backend developers, UI/UX designers, and product teams.",
      "Participate in code reviews, testing, and debugging to maintain code quality.",
    ],
  },
];

export default experiences;
