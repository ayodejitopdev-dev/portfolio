// All site text lives here. Edit this file to update the site.

export const person = {
  name: "Ayodeji Ayilola",
  title: "Senior Software Engineer",
  location: "Dallas, Texas",
  email: "ayodeji.topdev@gmail.com",
  description:
    "Senior software engineer in Dallas, Texas. Full-stack development with Python, Django, FastAPI, React and Next.js, plus evaluation of AI-generated code.",
};

// Links shown as buttons in the contact section.
export const links = [
  { label: "LinkedIn", url: "https://www.linkedin.com/in/ayodeji-ayilola-43114b454/" },
];

export type Role = {
  id: string;
  company: string;
  title: string;
  start: [year: number, month: number];
  end: [year: number, month: number] | null; // null = present
  summary: string;
  points: string[];
  stack: string[];
};

export const roles: Role[] = [
  {
    id: "softdoes",
    company: "SoftDoes",
    title: "Senior Software Engineer",
    start: [2023, 9],
    end: null,
    summary:
      "Full-stack web applications, from Python services and REST endpoints to the React interfaces on top of them.",
    points: [
      "Build backend functionality with Django and FastAPI, structured for clear separation of concerns.",
      "Implement responsive, reusable interfaces with React, Next.js and TypeScript.",
      "Develop supporting services and integrations with Node.js and NestJS.",
      "Integrate OpenAI APIs into application workflows, including request handling and response processing.",
      "Write automated tests, fix defects across the stack and take part in code reviews.",
    ],
    stack: ["Python", "Django", "FastAPI", "TypeScript", "React", "Next.js", "Node.js", "NestJS", "OpenAI API", "SQL"],
  },
  {
    id: "outlier",
    company: "Outlier",
    title: "AI Trainer and Evaluator, contract",
    start: [2023, 4],
    end: [2026, 8],
    summary:
      "Evaluation of AI-generated code and technical explanations for correctness, completeness, clarity and compliance with the task.",
    points: [
      "Assessed Python, JavaScript and TypeScript solutions by tracing logic, checking edge cases and finding bugs.",
      "Ranked competing model responses against structured rubrics and documented the technical reasons.",
      "Created coding prompts, test scenarios and reference solutions that measure reasoning and instruction following.",
      "Wrote actionable feedback explaining errors and reasoning gaps.",
    ],
    stack: ["Python", "JavaScript", "TypeScript", "LLM evaluation", "Prompt design", "Test design"],
  },
  {
    id: "google",
    company: "Google",
    title: "Software Engineer",
    start: [2018, 7],
    end: [2023, 8],
    summary:
      "Software features across backend services, APIs and user-facing application components.",
    points: [
      "Implemented backend logic, data-processing tasks and service functionality in Python.",
      "Built application interfaces and reusable components with TypeScript, JavaScript and React.",
      "Designed and integrated REST API workflows between frontend and backend services.",
      "Investigated defects and performance issues by tracing execution paths and reviewing logs.",
      "Worked with cross-functional partners to clarify requirements and deliver incremental improvements.",
    ],
    stack: ["Python", "TypeScript", "JavaScript", "React", "Node.js", "REST APIs", "SQL"],
  },
  {
    id: "swovo",
    company: "Swovo",
    title: "Full-Stack Developer",
    start: [2016, 10],
    end: [2018, 8],
    summary:
      "Application features across backend services, API layers and web interfaces.",
    points: [
      "Organized Python business logic into reusable modules.",
      "Built REST APIs that validate incoming data and connect frontend features to the backend.",
      "Developed interactive frontend components with JavaScript and React.",
      "Estimated development tasks and supported releases through testing and defect resolution.",
    ],
    stack: ["Python", "JavaScript", "React", "Node.js", "REST APIs", "SQL"],
  },
];

export const skills = [
  { area: "AI evaluation", items: ["LLM response evaluation", "Code evaluation", "Prompt design", "Response ranking", "Rubric-based assessment", "Reasoning and error analysis", "Test-case design", "Machine learning fundamentals"] },
  { area: "Languages", items: ["Python", "TypeScript", "JavaScript", "SQL"] },
  { area: "Backend and APIs", items: ["Django", "FastAPI", "Node.js", "NestJS", "REST", "GraphQL", "OpenAI API"] },
  { area: "Frontend", items: ["React", "Next.js", "HTML5", "CSS3", "Responsive UI"] },
  { area: "Data and infrastructure", items: ["PostgreSQL", "MySQL", "MongoDB", "Docker", "Linux", "Git", "CI/CD"] },
  { area: "Practices", items: ["API design", "Object-oriented programming", "Code review", "Automated testing", "Performance optimization", "Agile and Scrum"] },
];

export const education = {
  degree: "Bachelor of Computer Science and Information Technology",
  school: "Ekiti State University",
  years: "2008 to 2015",
};

export type Round = {
  language: string;
  task: string;
  a: string;
  b: string;
  better: "a" | "b";
  flawLine: number; // zero-based line in the weaker answer
  reason: string;
};

// Sample exercises written for this site.
export const rounds: Round[] = [
  {
    language: "Python",
    task: "Return the list with a tag added. Start a new list if none is given, and never change the caller's list.",
    a: `def add_tag(tag, tags=[]):
    tags.append(tag)
    return tags`,
    b: `def add_tag(tag, tags=None):
    return [*(tags or []), tag]`,
    better: "b",
    flawLine: 0,
    reason:
      "A creates its default list once, so every call without a list shares it. It also appends to the caller's list. B returns a new list each time.",
  },
  {
    language: "TypeScript",
    task: "Load every user in parallel and return them in the same order as the ids.",
    a: `async function load(ids: string[]) {
  return Promise.all(
    ids.map((id) => getUser(id))
  );
}`,
    b: `async function load(ids: string[]) {
  const users: User[] = [];
  ids.forEach(async (id) => {
    users.push(await getUser(id));
  });
  return users;
}`,
    better: "a",
    flawLine: 2,
    reason:
      "forEach does not wait for async callbacks, so B returns an empty array before any user arrives. A waits for all of them and keeps the order.",
  },
  {
    language: "SQL",
    task: "List every customer with their number of orders, including customers who have none.",
    a: `SELECT c.name, COUNT(*)
FROM customers c
LEFT JOIN orders o
  ON o.customer_id = c.id
GROUP BY c.id, c.name;`,
    b: `SELECT c.name, COUNT(o.id)
FROM customers c
LEFT JOIN orders o
  ON o.customer_id = c.id
GROUP BY c.id, c.name;`,
    better: "b",
    flawLine: 0,
    reason:
      "A customer with no orders still produces one joined row. COUNT(*) counts that row and reports 1. COUNT(o.id) skips the null and reports 0.",
  },
];
