import Image from "next/image";

const projects = [
  {
    title: "Massive-Scale Low-Latency Data Transfer Microservice",
    description:
      "Designed and built a Microsoft security microservice that contributed to approximately $5M in annual savings while supporting web-protection capabilities such as web-threat detection, content filtering, custom URL/IP indicators, and allow, warn, or block enforcement. The service improved visibility into web activity and helped security teams investigate and respond to risky destinations across Microsoft Edge and other browsers.",
    technologies: ["Microsoft Defender for Endpoint", "Azure", "C#", "Microservices", "Network Protection"],
    link: "/telemetry-uploader.html",
    reference: "https://learn.microsoft.com/en-us/defender-endpoint/web-protection-overview",
  },
  {
    title: "App Governance for Microsoft Security",
    description:
      "Lead designer and developer on the team that built Microsoft App Governance from the ground up. Instrumental in designing the network stack, microservices architecture, hosting infrastructure, and OData-based API that power visibility, governance, anomaly detection, policy alerts, and remediation for OAuth-enabled applications.",
    technologies: ["Microsoft Security", "Azure", "Microservices", "OData API", "Cloud Infrastructure"],
    link: "https://learn.microsoft.com/en-us/defender-cloud-apps/app-governance-manage-app-governance",
  },
  {
    title: "College Explorer",
    description:
      "Built and published a free college-discovery app for students, parents, and counselors. College Explorer brings together data on more than 5,000 U.S. colleges, including acceptance rates, costs, popular majors, graduation rates, starting salaries, locations, campus sizes, and application deadlines. Users can compare colleges side by side and build Reach, Match, and Safety lists.",
    technologies: ["Flutter", "iOS", "Android", "Firebase", "Google Maps", "College Scorecard API"],
    image: "/images/college-explorer-search.png",
    link: "https://play.google.com/store/apps/details?id=com.gavs.college_app&hl=en",
    storeLinks: [
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/college-explorer-us-colleges/id6838979861",
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.gavs.college_app",
      },
    ],
  },
  {
    title: "Redmond Rentals",
    description:
      "Designed and built a community tool-sharing marketplace for renting lawn equipment, power tools, ladders, and other household equipment from nearby neighbors. The platform supports ZIP-based discovery, admin-reviewed listings, protected pickup areas, owner discounts, ratings, multi-provider authentication, Stripe card payments with separate refundable deposit authorization, owner payouts, email notifications, and server-side rental validation.",
    technologies: ["Next.js", "TypeScript", "Express", "Prisma", "PostgreSQL", "Stripe"],
    image: "/images/redmond-rentals.jpg",
    link: "https://redmond-rentals.org",
  },
  {
    title: "Global Infrastructure Deployment",
    description:
      "Architected the infrastructure deployment module that enabled scaling services across 21 Azure regions in under a year.",
    technologies: ["Azure", "Infrastructure as Code", "DevOps"],
  },
  {
    title: "Security & Scale Backend Systems",
    description:
      "Led backend development for systems that handle tens of billions of calls daily, playing a critical role in safeguarding customer data at massive scale.",
    technologies: ["Microservices", "Security", "High Availability"],
  },
  {
    title: "Service Fabric Test Framework",
    description:
      "Built a fully automated test framework that bootstrapped Service Fabric across 500+ VMs, enabling rigorous testing and quality assurance.",
    technologies: ["Service Fabric", "Automation", "Testing"],
  },
  {
    title: "Cloud Mail Migration Services",
    description:
      "Designed and developed cloud-based services at SkyKick for seamless mail migration to Microsoft Office 365.",
    technologies: ["Azure", "C#", "Office 365", "SQL Server"],
  },
  {
    title: "Pharmacogenetic SaaS Platform",
    description:
      "Developed end-to-end cloud-based SaaS solutions that transformed pharmacogenetic test results into actionable clinical reports.",
    technologies: ["Cloud", "SaaS", "Healthcare"],
  },
  {
    title: "Oracle BPEL UI Wizard",
    description:
      "Designed and implemented a UI wizard that detects file formats and suggests appropriate converted XML formats, also generates XSD.",
    technologies: ["Java", "XML", "XSD", "Oracle"],
  },
];

export default function ProjectsPage() {
  return (
    <main className="max-w-4xl mx-auto p-10">
      <h1 className="text-4xl font-bold">Projects</h1>
      <p className="mt-2 text-foreground/60">Key projects and achievements</p>

      <div className="mt-10 grid gap-6">
        {projects.map((project, index) => (
          <div
            key={index}
            className="p-6 border border-foreground/10 rounded-lg hover:border-foreground/30 transition-colors"
          >
            {project.image && (
              <div className="relative mb-5 h-48 overflow-hidden rounded-lg">
                <Image
                  src={project.image}
                  alt={`${project.title} project image`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 768px"
                />
              </div>
            )}
            <h2 className="text-xl font-semibold">
              {project.link ? (
                <a
                  href={project.link}
                  className="hover:underline"
                  target={project.link.startsWith("http") ? "_blank" : undefined}
                  rel={project.link.startsWith("http") ? "noreferrer" : undefined}
                >
                  {project.title}
                </a>
              ) : (
                project.title
              )}
            </h2>
            <p className="mt-2 text-foreground/70">{project.description}</p>
            {project.reference && (
              <p className="mt-2 text-sm text-foreground/60">
                Reference: <a href={project.reference} className="underline hover:text-foreground" target="_blank" rel="noreferrer">Microsoft Defender Web Protection documentation</a>
              </p>
            )}
            {project.storeLinks && (
              <div className="mt-4 flex flex-wrap gap-3">
                {project.storeLinks.map((store) => (
                  <a
                    key={store.href}
                    href={store.href}
                    className="rounded-md border border-foreground/20 px-3 py-2 text-sm font-medium hover:border-foreground/50 hover:underline"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {store.label} →
                  </a>
                ))}
              </div>
            )}
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-1 bg-foreground/10 rounded text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
