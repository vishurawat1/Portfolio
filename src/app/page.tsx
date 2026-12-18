import { PortfolioFrame } from "@/components/PortfolioFrame";

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.rawwat.com/#website",
      url: "https://www.rawwat.com/",
      name: "Vishwajeet Rawat — Personal Developer Portfolio",
      description:
        "Personal developer portfolio showcasing backend & full-stack software engineering projects (CarePulse HIMS, AI Resume Analyzer, KS Farms Banquet OS), experience timeline, verified certifications, and contact channels for Vishwajeet Rawat.",
      publisher: { "@id": "https://www.rawwat.com/#person" },
    },
    {
      "@type": "ProfilePage",
      "@id": "https://www.rawwat.com/#profilepage",
      url: "https://www.rawwat.com/",
      name: "Vishwajeet Rawat — Personal Developer Portfolio",
      mainEntity: { "@id": "https://www.rawwat.com/#person" },
    },
    {
      "@type": "Person",
      "@id": "https://www.rawwat.com/#person",
      name: "Vishwajeet Rawat",
      url: "https://www.rawwat.com/",
      jobTitle: "Full Stack & Backend Software Developer",
      description:
        "Full Stack & Backend Software Developer with SWE internship experience at DDPI Groups (Jul 2026 – Nov 2026) and Ambiguity Labs (Jun 2026 – Jul 2026). Specializes in Next.js, TypeScript, PostgreSQL, Prisma ORM, MongoDB, Node.js, RBAC security, and AWS EC2/VPC.",
      email: "mailto:rawatvishwajeet784@gmail.com",
      telephone: "+91-7505579923",
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "VIT Bhopal University",
        },
        {
          "@type": "Organization",
          name: "Doddapaneni Group (DDPI Groups)",
        },
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bhopal",
        addressRegion: "MP",
        addressCountry: "IN",
      },
      sameAs: [
        "https://github.com/vishurawat1",
        "https://www.linkedin.com/in/vishwajeet-rawat1/",
      ],
      knowsAbout: [
        "JavaScript",
        "TypeScript",
        "React.js",
        "Next.js",
        "Node.js",
        "Express.js",
        "PostgreSQL",
        "Prisma ORM",
        "MongoDB",
        "Python",
        "C++",
        "Java",
        "AWS",
        "Docker",
        "Full Stack & Backend Engineering",
      ],
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
      />
      <PortfolioFrame />
      <main className="sr-only" aria-label="Vishwajeet Rawat Personal Developer Portfolio">
        <header>
          <p>Full Stack &amp; Backend Software Engineer · Personal Developer Portfolio</p>
          <h1>Vishwajeet Rawat — Full Stack &amp; Backend Software Engineer</h1>
          <p>
            Full Stack Software Developer specializing in transactional backend architecture,
            PostgreSQL and MongoDB query optimization, RBAC authentication, and production Next.js
            applications deployed across AWS EC2/VPC and Vercel. Former Software Engineer Intern at
            Doddapaneni Group (DDPI Groups, Jul 2026 – Nov 2026) and Ambiguity Labs (Jun 2026 – Jul
            2026), and B.Tech CSE student at VIT Bhopal University.
          </p>
          <nav aria-label="Portfolio Links">
            <a href="https://drive.google.com/file/d/13ZUF7EYRlaXq0LyMTZ7gRmFJwbDXPTBh/view?usp=sharing">
              View Résumé
            </a>
            <a href="https://wa.me/917505579923">Send a Message on WhatsApp</a>
            <a href="https://github.com/vishurawat1">GitHub Profile</a>
            <a href="https://www.linkedin.com/in/vishwajeet-rawat1/">LinkedIn Profile</a>
            <a href="mailto:rawatvishwajeet784@gmail.com">Email Vishwajeet Rawat</a>
          </nav>
        </header>

        <section aria-labelledby="ssr-projects">
          <h2 id="ssr-projects">Projects &amp; Engineering Case Studies</h2>
          <ul>
            <li>
              <a href="https://carepulse-hims.vercel.app/">CarePulse HIMS — Hospital Information Management System</a>{" "}
              (<a href="https://github.com/vishurawat1/carepulse-hims">GitHub</a>): Flagship backend
              engineering MVP built with Next.js 16, TypeScript (strict), PostgreSQL (Neon), Prisma
              ORM, HTTP-only JWT (jose), and 4-role RBAC. Prevents slot double-booking via a nullable
              activeSlotKey unique constraint, locks IPD beds atomically inside prisma.$transaction,
              calculates itemized invoice balances server-side, and enforces discharge governance
              with mandatory Admin Override audit logging.
            </li>
            <li>
              <a href="https://vr-resume-analysis.vercel.app/">AI Resume Analyzer</a>{" "}
              (<a href="https://github.com/vishurawat1/resume-analysis">GitHub</a>): Next.js,
              TypeScript, Firebase Firestore, Groq, Gemini, Zod, and @react-pdf/renderer ATS
              platform with SHA-256 prompt caching, sliding-window rate limiting, and multi-model
              fallback achieving 95% parsing accuracy across 100+ test resumes.
            </li>
            <li>
              <a href="https://vr-budget-calculator.vercel.app/">KS Farms Banquet OS — Wedding Budget Platform</a>:
              React, Node.js, Express, MongoDB, and Clerk authentication deterministic pricing
              engine supporting 15+ event configurations and 30% UI redundancy reduction via reusable
              custom hooks.
            </li>
          </ul>
        </section>

        <section aria-labelledby="ssr-experience">
          <h2 id="ssr-experience">Experience &amp; Education Timeline</h2>
          <ul>
            <li>
              Software Engineer Intern — Doddapaneni Group (DDPI Groups), Jul 2026 – Nov 2026:
              Engineered MERN / Next.js platforms (+25% user engagement), reduced endpoint latency
              by 15% via compound MongoDB indexing and optimized aggregation pipelines, and managed
              AWS EC2/VPC &amp; Vercel CI/CD deployments.
            </li>
            <li>
              Software Engineer Intern — Ambiguity Labs, Jun 2026 – Jul 2026: Built programmatic
              data labeling workflows using Snorkel AI and automated verification test suites inside
              Docker containers.
            </li>
            <li>
              Technical Lead (formerly Technical Co-Lead) — Health-O-Tech Club, VIT Bhopal, Sep 2025
              – Sep 2026 (previously Core Technical Member, 2023 – 2024): Led a 10-member
              engineering team serving 500+ active users at 99.9% uptime and reviewed 30+ PRs.
            </li>
            <li>
              B.Tech in Computer Science and Engineering — VIT Bhopal University, Aug 2023 – Jun
              2027 (CGPA: 7.9 / 10.0).
            </li>
          </ul>
        </section>

        <section aria-labelledby="ssr-skills">
          <h2 id="ssr-skills">Technical Skills</h2>
          <p>
            JavaScript, TypeScript, Python, C++, Java, SQL, HTML5, CSS3, React.js, Next.js, Tailwind
            CSS, Node.js, Express.js, REST APIs, Microservices, PostgreSQL, Prisma ORM, MongoDB,
            Firebase Firestore, AWS (EC2, VPC, S3), Vercel, Docker, Git.
          </p>
        </section>

        <section aria-labelledby="ssr-certificates">
          <h2 id="ssr-certificates">10 Verified Certifications</h2>
          <ul>
            <li>Cloud Computing (Elite, 87%) — NPTEL · IIT Kharagpur (Jul–Oct 2026, NPTEL26CS150MANUAL0020816)</li>
            <li>Oracle Cloud Infrastructure Certified Foundations Associate — Oracle University (17 Sept 2026, 102926422OCI26FNDCFA)</li>
            <li>Marketing Analytics (Elite + Gold, 90%) — NPTEL · IIT Kharagpur (Jan–Apr 2026, NPTEL26MG33S1052403096)</li>
            <li>Google IT Support Certificate — Google Career Certificates (02 Feb 2026, Credly ID: ET2H2Avf)</li>
            <li>The Bits and Bytes of Computer Networking — Google · Coursera (15 Nov 2025, ID: OA0HK850IQDX)</li>
            <li>Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate — Oracle University (18 Oct 2025, 102926422OCI25AICFA)</li>
            <li>Official Practice Question Set: AWS Certified Cloud Practitioner (CLF-C02) — AWS Training &amp; Certification (17 Sept 2025)</li>
            <li>AWS Technical Essentials — AWS Training &amp; Certification (17 Sept 2025)</li>
            <li>Technology Job Simulation — Deloitte · Forage (04 July 2025, 8WExfxS2YXNx6f6CQ)</li>
            <li>MATLAB Onramp (100% Complete) — MathWorks (23 Aug 2023)</li>
          </ul>
        </section>

        <footer>
          <h2 id="ssr-contact">Contact</h2>
          <p>
            Email: rawatvishwajeet784@gmail.com | Phone / WhatsApp: +91-7505579923 | Bhopal, MP,
            India.
          </p>
        </footer>
      </main>
    </>
  );
}
