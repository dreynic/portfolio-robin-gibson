import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Robin",
  lastName: "Gibson",
  name: "Robin Gibson",
  role: "Full-Stack Developer",
  avatar: "/images/avatar.jpg",
  email: "robin.gbsn05@gmail.com",
  location: "Asia/Jakarta", // IANA time zone identifier
  languages: ["English", "Bahasa"],
  locale: "en",
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>Updates on what I'm building and learning</>,
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/dreynic",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/robin-gibson-se",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
  {
    name: "WhatsApp",
    icon: "whatsapp",
    link: "https://wa.me/62895404461600",
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
  headline: <>Full-stack developer. End-to-end builder.</>,
  featured: {
    display: false,
    title: <></>,
    href: "",
  },
  subline: (
    <>
      I'm {person.firstName} — shipped modules used by{" "}
      <Text as="span" size="xl" weight="strong">
        20,000+ users
      </Text>{" "}
      at Astra Honda Motor and led full-stack delivery on a Next.js + Laravel thesis project.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} based in Indonesia`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        I'm a final-year Software Engineering student at Binus University,
        wrapping things up after finishing my thesis defense. Full-stack by
        inclination — equally comfortable writing Java/Spring on the backend and
        building interfaces with Next.js and Tailwind on the frontend.
        <br />
        <br />
        My internship at Astra Honda Motor wasn't a sandbox project. I built
        modules for an internal tool used by over 20,000 people. That experience
        taught me what it means to ship real software — the kind where a bug in
        your calculation module means someone's parking permit doesn't work.
        <br />
        <br />
        I like owning things end-to-end rather than just one layer. Schema
        design, backend logic, the pixels on screen — I'd rather understand the
        whole picture.
        <br />
        <br />
        Outside of code, I build Gunpla (Gundam model kits) — a hobby in
        precision, patience, and occasionally deviating from the instructions.
        I've also coordinated a 40-person spiritual retreat across 13 divisions
        and mentored a cohort of 11 freshmen at Binus, so I'm no stranger to
        leading teams and keeping things on track.
      </>
    ),
  },
  work: {
    display: true,
    title: "Work Experience",
    experiences: [
      {
        company: "PT Astra Honda Motor (AHM) Tbk.",
        timeframe: "Feb 2026 – Jun 2026",
        role: "Fullstack Developer Intern",
        achievements: [
          <>
            Built 2 of 6 modules in AHM's Internal Portal — a parking permit &
            vehicle management system used by 20,000+ users across divisions —
            using Java Spring Framework with a layered
            controller-service-repository architecture.
          </>,
          <>
            Designed and shipped the NQI (Net Quality Income) calculation module,
            automating a manual process that previously took 2 hours and
            eliminating calculation errors from manual input.
          </>,
          <>
            Wrote and executed 70 test cases across unit, integration, and system
            testing, supporting a smooth transition to production.
          </>,
          <>
            Designed the interface for 2 new applications and 3 new database
            tables in Oracle DB (with their relations), ensuring the new
            interfaces and schema met company standards.
          </>,
        ],
        images: [],
      },
      {
        company: "PT Acarindo Internasional (Ads Media Mix)",
        timeframe: "Feb 2025 – Jan 2026",
        role: "Web Developer Intern",
        achievements: [
          <>
            Built and maintained 4 client-facing websites using Next.js and
            Tailwind CSS, focused on performance and cross-device usability.
          </>,
          <>
            Worked directly with clients to translate requirements into technical
            scope, keeping delivery on schedule across weekly sprints.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Education",
    institutions: [
      {
        name: "Binus University",
        description: (
          <>
            Bachelor of Software Engineering · GPA: 3.73 / 4.00 · Expected
            graduation: December 2026
          </>
        ),
      },
      {
        name: "Regina Pacis Bogor",
        description: <>High School · Graduated 2022</>,
      },
    ],
  },
  technical: {
    display: true,
    title: "Technical Skills",
    skills: [
      {
        title: "Frontend",
        description: (
          <>
            Building responsive, performant interfaces with modern frameworks and
            tooling.
          </>
        ),
        tags: [
          { name: "Next.js", icon: "nextjs" },
          { name: "JavaScript", icon: "javascript" },
          { name: "HTML5", icon: "html5" },
          { name: "CSS3", icon: "css3" },
          { name: "Tailwind CSS", icon: "tailwindcss" },
        ],
        images: [],
      },
      {
        title: "Backend",
        description: (
          <>
            Server-side development with strongly typed languages and REST API
            design.
          </>
        ),
        tags: [
          { name: "Java (Spring)", icon: "spring" },
          { name: "Laravel (PHP)", icon: "laravel" },
          { name: "Node.js", icon: "nodejs" },
        ],
        images: [],
      },
      {
        title: "Database",
        description: (
          <>Schema design and query optimization across relational databases.</>
        ),
        tags: [
          { name: "MySQL", icon: "mysql" },
          { name: "PostgreSQL", icon: "postgresql" },
          { name: "Oracle", icon: "oracle" },
        ],
        images: [],
      },
      {
        title: "Tools & Workflow",
        description: (
          <>Version control, API testing, design collaboration, and deployment.</>
        ),
        tags: [
          { name: "Git", icon: "git" },
          { name: "Postman", icon: "postman" },
          { name: "Figma", icon: "figma" },
          { name: "Vercel", icon: "vercel" },
        ],
        images: [],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about dev and tech...",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work: Work = {
  path: "/work",
  label: "Project",
  title: `Projects – ${person.name}`,
  description: `Full-stack projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/work/projects
  // All projects will be listed on the /home and /work routes
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  // Gallery route is disabled — images below are placeholders
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "image",
      orientation: "vertical",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
