import Image from "next/image";

const projects = [
  {
    title: "App Governance for Microsoft Security",
    description:
      "Lead designer and developer on the team that built Microsoft App Governance from the ground up. Instrumental in designing the network stack, microservices architecture, hosting infrastructure, and OData-based API that power visibility, governance, anomaly detection, policy alerts, and remediation for OAuth-enabled applications.",
    technologies: ["Microsoft Security", "Azure", "Microservices", "OData API", "Cloud Infrastructure"],
    link: "https://learn.microsoft.com/en-us/defender-cloud-apps/app-governance-manage-app-governance",
  },
  {
    title: "Redmond Rentals",
    description:
      "Designed and built a production community tool-sharing marketplace for renting lawn equipment, power tools, ladders, and other household equipment from nearby neighbors. The platform supports ZIP-based discovery, listing creation and admin review, private pickup-area protection, owner discounts, ratings, and responsive web onboarding. Implemented multi-provider authentication, client-direct Vercel Blob image uploads, Stripe card payments with separate refundable deposit authorization, Stripe Connect owner payouts, Resend email notifications, and server-side rental and payment validation. Deployed the full-stack application on Vercel with a Prisma-backed database and documented legal, payment, and owner onboarding flows.",
    technologies: ["Next.js", "TypeScript", "Express", "Prisma", "PostgreSQL", "Stripe", "Vercel", "Vercel Blob"],
    link: "https://redmond-rentals.org",
  },
  {
    title: "College Explorer",
    description:
      "Built and published a Flutter college-discovery app that helps students research, compare, and save colleges. The app combines Google sign-in, College Scorecard data, map-based exploration, favorites stored locally, and a community discussion experience to support college decision-making.",
    technologies: ["Flutter", "Firebase", "Google Maps", "College Scorecard API"],
    image: "/images/college-explorer-search.png",
    link: "https://play.google.com/store/apps/details?id=com.gavs.college_app&hl=en",
  },
  {
    title: "Cost-Saving Microservice",
    description:
      "Designed and built a Microsoft security microservice that contributed to approximately $5M in annual savings while supporting web-protection capabilities such as web-threat detection, content filtering, custom URL/IP indicators, and allow, warn, or block enforcement. The service improved visibility into web activity and helped security teams investigate and respond to risky destinations across Microsoft Edge and other browsers.",
    technologies: ["Microsoft Defender for Endpoint", "Azure", "C#", "Microservices", "Network Protection"],
    link: "/telemetry-uploader.html",
    reference: "https://learn.microsoft.com/en-us/defender-endpoint/web-protection-overview",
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
