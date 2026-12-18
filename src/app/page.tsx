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
        "Personal developer portfolio showcasing software engineering projects, technical stack, work experience, certifications, and contact information for Vishwajeet Rawat.",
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
      jobTitle: "Full Stack Developer",
      description:
        "Full Stack Developer and Software Engineer Intern at DDPI Groups specializing in Next.js, TypeScript, React, Node.js, MongoDB, AWS cloud infrastructure, and LLM integrations.",
      email: "mailto:rawatvishwajeet784@gmail.com",
      telephone: "+91-7505579923",
      worksFor: {
        "@type": "Organization",
        name: "Doddapaneni Group (DDPI Groups)",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "VIT Bhopal University",
      },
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
        "MongoDB",
        "PostgreSQL",
        "Python",
        "C++",
        "Java",
        "AWS",
        "Docker",
        "Full Stack Web Development",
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
          <p>Personal Developer Portfolio</p>
          <h1>Vishwajeet Rawat — Full Stack Developer &amp; Software Engineer</h1>
          <p>
            I am a Full Stack Developer specializing in scalable backend systems,
            secure data layers, and highly responsive user interfaces. Currently
            working as a Full Stack Engineer Intern at DDPI Groups and pursuing
            a B.Tech in Computer Science and Engineering at VIT Bhopal University.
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
          <h2 id="ssr-projects">Projects</h2>
          <ul>
            <li>
              <a href="https://vr-resume-analysis.vercel.app/">AI Resume Analyzer</a> — Next.js,
              TypeScript, Gemini, Groq, and Zod ATS platform achieving 95% parsing accuracy across
              100+ resumes with multi-model fallback.
            </li>
            <li>
              <a href="https://vr-budget-calculator.vercel.app/">Wedding Budget Platform</a> — React,
              Node.js, Express, MongoDB, and Clerk pricing engine with real-time computation.
            </li>
            <li>
              <a href="https://github.com/vishurawat1">Modern URL Shortener</a> — React, Node.js,
              Express, MongoDB, and Recharts microservice with NanoID redirection and QR generator.
            </li>
          </ul>
        </section>

        <section aria-labelledby="ssr-experience">
          <h2 id="ssr-experience">Experience &amp; Education</h2>
          <ul>
            <li>
              Software Engineer Intern — Doddapaneni Group (DDPI Groups), Jul 2026 – Present:
              Engineered MERN / Next.js platforms, reduced endpoint latency by 15%, and managed
              AWS EC2/VPC &amp; Vercel deployments.
            </li>
            <li>
              Software Engineer Intern — Ambiguity Labs, Jun 2026 – Jul 2026: Built programmatic
              labeling workflows using Snorkel AI and automated Docker test suites.
            </li>
            <li>
              Technical Lead &amp; Core Member — Health-o-Tech Club, VIT Bhopal, 2023 – Present:
              Led a 10-member engineering team serving 500+ active users and reviewed 30+ PRs.
            </li>
            <li>
              B.Tech in Computer Science and Engineering — VIT Bhopal University, 2023 – 2027 (7.9 CGPA).
            </li>
          </ul>
        </section>

        <section aria-labelledby="ssr-skills">
          <h2 id="ssr-skills">Technical Skills</h2>
          <p>
            JavaScript, TypeScript, Python, C++, Java, SQL, HTML5, CSS3, React.js, Next.js 15,
            Tailwind CSS, Node.js, Express.js, REST APIs, Microservices, MongoDB, AWS, Docker, Git.
          </p>
        </section>

        <section aria-labelledby="ssr-certificates">
          <h2 id="ssr-certificates">Verified Certifications</h2>
          <p>
            10 verified credentials from NPTEL (Cloud Computing, Marketing Analytics), Oracle Cloud
            Infrastructure (AI Foundations Associate, Certified Foundations Associate), AWS (Certified
            Cloud Practitioner Practice, Technical Essentials), Google (IT Support Certificate,
            Computer Networking), Deloitte Technology Job Simulation, and MathWorks (MATLAB Onramp).
          </p>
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
