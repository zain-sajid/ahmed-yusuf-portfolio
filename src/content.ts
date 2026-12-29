export const nav = [
  { label: "Experiences", id: "experiences" },
  { label: "Extracurricular", id: "extracurricular" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
];

export const intro =
  "This portfolio brings together my work in AI evaluation, statistical modeling, and economics research. I use programming and data analysis to test how systems perform, understand where they fall short, and turn findings into practical improvements.";

export type Brand = "pareto" | "afterquery" | "stemotics" | "guelph";

export type Experience = {
  brand: Brand;
  title: string;
  bullets: string[];
  tags: string[];
  quote: string;
};

export const experiences: Experience[] = [
  {
    brand: "pareto",
    title: "Finance & AI Research Intern",
    bullets: [
      "Developed comprehensive evaluation frameworks for financial models, improving decision-making accuracy by 25%",
      "Built executive dashboards synthesizing complex data into actionable insights for stakeholder optimization",
      "Performed detailed market research and financial analysis, creating presentations outlining strategic growth initiatives",
    ],
    tags: ["Python", "SQL"],
    quote:
      "I worked with an AI assistant on realistic office-document tasks involving PowerPoint, Excel, and Word. I also performed data analysis and market research using Python. I evaluated the clarity, accuracy, and overall quality of the model's output.",
  },
  {
    brand: "afterquery",
    title: "AI Research Specialist",
    bullets: [
      "Created PowerPoint presentations summarizing financial insights and market trends for executive decision-making",
      "Designed automated dashboards using Python, reducing manual analysis by 35% and accelerating planning efficiency",
      "Contributed to research project optimizing analytical frameworks in finance and technology, enhancing data insights",
    ],
    tags: ["PowerPoint", "Excel"],
    quote:
      "I contributed to financial and AI-driven research by building automated Python dashboards, streamlining analysis workflows, and supporting executives with clear PowerPoint briefs. I contributed to AI research by designing and testing prompts for autonomous agents across finance, technology, and data domains, using Python for budgeting, forecasting, and data analysis to generate key insights.",
  },
  {
    brand: "stemotics",
    title: "Office Analyst Intern",
    bullets: [
      "Created PowerPoint decks to teach programming and robotics to 20–30 students weekly on a rotating basis",
      "Improved student comprehension by 30% through problem-solving activities and hands-on instruction with modern teaching methods",
      "Built advanced Excel financial models integrating KPI tracking and forecasting to enhance reporting efficiency",
    ],
    tags: ["PowerPoint", "Excel"],
    quote:
      "I learned how to break down complex topics into simple, logical steps. This helped me explain challenging concepts in a way that students could easily understand.",
  },
  {
    brand: "guelph",
    title: "Research Assistant",
    bullets: [
      "Analyzed large Canadian renewable-energy investment datasets using SQL and Python, identifying $2.3M in opportunities and high-ROI sectors",
      "Modelled 15+ market cash-flow forecasts to evaluate long-term returns and improve investment allocation efficiency by 20% across the organization",
      "Delivered strategic reports turning complex econometric data into clear insights on high-ROI, sustainable energy investments for Canada",
    ],
    tags: ["Python", "SQL"],
    quote:
      "I analyzed large Canadian renewable-energy datasets using Python and SQL to identify high-ROI investment opportunities. The work focused on comparing wind, solar, hydro, and biomass projects. My findings highlighted key optimization opportunities to support sustainable growth.",
  },
];

export const extracurriculars = [
  {
    title: "Deloitte Case Competition",
    body: "3rd Place out of 75 Teams – Deloitte Community Case Competition (DC3), 2025: Designed financial and operational strategy improving efficiency, diversifying revenue, and supporting long-term scalability for a non-profit company helping at-risk seniors from social isolation.",
    video: "/media/deloitte.mp4",
    poster: "/media/deloitte.jpg",
  },
  {
    title: "JDCC Digital Strategy Team",
    body: "Every Saturday, our team received a real-world business case and had one laptop and no internet to develop a complete digital strategy. We had to solve large-scale problems across different industries and present our solution in front of a live audience.",
    video: "/media/jdcc.mp4",
    poster: "/media/jdcc.jpg",
  },
];

export const projects = [
  {
    title: "Asian Business Leaders",
    image: "/photos/abl.jpg",
    bullets: [
      "Attended leadership sessions to improve leadership, public speaking and presentation skills",
      "Held case competitions to boost club engagement across campus",
    ],
  },
  {
    title: "Google Developer Student Club",
    image: "/photos/gdsc.jpg",
    bullets: ["Used JavaScript, CSS, HTML to build websites"],
  },
  {
    title: "Lang Tax Case Competition 2025",
    image: "/photos/lang.jpg",
    bullets: [
      "Provided a digital solution for manufacturing industry to reduce costs and grow sustainably",
    ],
  },
  {
    title: "Business Technology Group",
    image: "/photos/btg.jpg",
    bullets: [
      "First campus-wide initiative to integrate AI into workflows to improve efficiency",
      "Responsible for holding workshops and leading hackathons",
    ],
  },
  {
    title: "Digital Corporate Team (ABL)",
    image: "/photos/corporate.jpg",
    bullets: [
      "Partnered with a team of 5 to secure company sponsorships by conducting targeted outreach",
      "Built executive-level dashboards and presentations using Python and Tableau to support strategic decision-making",
    ],
  },
  {
    title: "DC3 Case Competition Winner",
    image: "/photos/dc3.jpg",
    bullets: [
      "Worked to provide digital solutions for a non-profit to scale, improve operations and revenues",
      "Met the clients and provided solutions for their specific needs",
    ],
  },
  {
    title: "Resident Assistant",
    image: "/photos/ra.jpg",
    bullets: [
      "Worked with a 20-member RA team to support 300+ residents through events and conflict resolution",
      "It taught me effective communication, staying calm under pressure, and building trust",
    ],
  },
];

const deck = (path: string) =>
  `https://uoguelphca-my.sharepoint.com/:p:/g/personal/ayusuf07_uoguelph_ca/${path}`;

export type Deck = {
  title: string;
  href: string;
  /** CSS background behind the logo. */
  background: string;
  /** Text and control colour that reads on the background. */
  tone: "light" | "dark";
  logos?: { src: string; alt: string; className: string }[];
  photo?: string;
};

export const decks: Deck[] = [
  {
    title: "Lyft Financial Forecasting Analysis",
    href: deck("IQDJCZIGGaZISLqJQtDniuwWAc9D3pL3c4w5ZtolaMSgCYo?e=8bmemi"),
    background: "#ff0ab1",
    tone: "light",
    logos: [{ src: "/logos/lyft.svg", alt: "Lyft", className: "h-24 md:h-28" }],
  },
  {
    title: "Microsoft X Avanade Synergy Analysis",
    href: deck("IQAfX_1x7EjESINzFJq3i2khATc7nh0aVB582Z94O4I6QSs?e=tV9te2"),
    background: "#f6f7f9",
    tone: "dark",
    logos: [{ src: "/logos/microsoft.svg", alt: "Microsoft", className: "h-9 md:h-20" }],
  },
  {
    title: "European Automobile Industry Analysis",
    href: deck("IQD0DaY1yWPXQoOmGqUNe70TAbbJw0GIGq7ikARrlGOuE58?e=NqqymY"),
    background: "radial-gradient(circle at 50% 55%, #2a2b30, #000 65%)",
    tone: "light",
    logos: [{ src: "/logos/mercedes.svg", alt: "Mercedes-Benz", className: "h-24 md:h-28" }],
  },
  {
    title: "Canada Renewable Energy Research",
    href: deck("IQCCnTNeqom1QJQj6Q8Y9WwNAd7tTD9WMPwxcUw0JbP5NOo?e=4JMeYQ"),
    background: "#17364f",
    tone: "light",
    photo: "/photos/renewables.jpg",
  },
  {
    title: "Nvidia X CoreWeave",
    href: deck("IQAnmN-y5l-ORL640xYqRdjKAcqPza03HvOv09BHINCtwDQ?e=Xe2nuY"),
    background: "#000",
    tone: "light",
    logos: [
      { src: "/logos/nvidia.svg", alt: "NVIDIA", className: "h-7 md:h-14" },
      { src: "/logos/coreweave.svg", alt: "CoreWeave", className: "h-7 md:h-14" },
    ],
  },
  {
    title: "Shopify Code Equity",
    href: deck("IQBiu-1x7FxnSb-bt2AOVh5lAQXKwnMwdaa07sTH_7mee0I?e=2cSPQM"),
    background: "linear-gradient(135deg, #4f8f2c, #86bf27)",
    tone: "light",
    logos: [{ src: "/logos/shopify.svg", alt: "Shopify", className: "h-12 md:h-24" }],
  },
  {
    title: "Morocco Economic Analysis",
    href: deck("IQAgQl8g2aiPSpb0yFOQpFgwAXny_oZZhJWVUrqyp9SFN8Y?e=nAe9bA"),
    background: "#c1272d",
    tone: "light",
    logos: [{ src: "/logos/morocco-star.svg", alt: "Flag of Morocco", className: "h-24 md:h-28" }],
  },
  {
    title: "Manufacturing Industry Technology Integration",
    href: deck("IQAlfgxJTGDiR5a68ioMSJGWAaA5BQ3FNJky_tf-SwoIp7s?e=fAGgdg"),
    background: "#f1f1f1",
    tone: "dark",
    photo: "/photos/green-industry.jpg",
  },
  {
    title: "Air Canada Technology Integration",
    href: deck("IQBKqjYgpnEJTadfLkFJeh9-AQ7OsRbyEropAKFZtPkqcFU?e=cRagG6"),
    background: "#f6f7f9",
    tone: "dark",
    logos: [{ src: "/logos/air-canada.svg", alt: "Air Canada", className: "h-[22px] md:h-16" }],
  },
];

export const certifications = [
  {
    name: "Bloomberg",
    href: "https://portal.bloombergforeducation.com/certificates/UTk7W25jptwEGFgGq6M4nE9h",
    logo: "/logos/bloomberg.svg",
    background: "#000",
  },
  {
    name: "Coursera",
    href: "https://www.coursera.org/account/accomplishments/verify/ZJYNGGEMWDRF",
    logo: "/logos/coursera.svg",
    background: "#0056d2",
  },
  {
    name: "Microsoft",
    href: "https://learn.microsoft.com/en-us/users/ahmedyusuf-5790/achievements/h7vpex38?ref=https%3A%2F%2Fwww.linkedin.com%2F",
    logo: "/logos/microsoft.svg",
    background: "#f3f3f3",
  },
  {
    name: "Google",
    href: "https://www.coursera.org/account/accomplishments/verify/Y6XBXVDTPFA4?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course",
    logo: "/logos/google.svg",
    background: "#f3f3f3",
  },
  {
    name: "Intuit",
    href: "https://www.coursera.org/account/accomplishments/verify/WSLAYVAZEHSE",
    logo: "/logos/intuit.svg",
    background: "#236cff",
  },
];

export const contact = {
  linkedin: "https://www.linkedin.com/in/ahmedyusuf1709/",
  // Carried over from the Framer site. This opens a draft in the visitor's own
  // Gmail and only works for the draft's owner; swap for "mailto:<address>".
  email:
    "https://mail.google.com/mail/u/0/#inbox?compose=CllgCJNvNQmSXFvnpksbRHgXDhLQShbLWNpptfLjhvLSqCSfXbFfrskStjPLqGCMXkWHMhFFzLq",
  resume:
    "https://drive.google.com/file/d/1AveXWajSVYsqLsZibw8W4nDQ4TkJfZvw/view?usp=sharing",
};
