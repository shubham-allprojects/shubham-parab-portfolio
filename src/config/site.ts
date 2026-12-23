export type ThemeAsset = {
  dark: string;
  light: string;
};

export const siteConfig = {
  name: "Shubham Parab",
  title: "Shubham Parab | Full Stack Engineer",
  description:
    "Full Stack Developer with 4.3+ years of experience building scalable web applications using React.js, Next.js, TypeScript, Node.js, and PostgreSQL.",
  locale: "en_IN",
  email: "shubhamp.jobs@gmail.com",
  phone: "+91 7020609966",
  location: "India",
  linkedin: "https://www.linkedin.com/in/shubham-parab-35bab72a8",
  github: "https://github.com/shubham-allprojects",
  resumePath: "/assets/documents/Shubham-Parab-Resume.pdf",
  resumeFileName: "Shubham-Parab-Resume.pdf",
  profileImage: "/assets/images/profile/shubham-parab.jpg",
  visuals: {
    heroComposition: {
      dark: "/assets/images/dark/hero-composition.webp",
      light: "/assets/images/light/hero-composition.webp",
    },
    architectureSystem: {
      dark: "/assets/images/dark/architecture-system.webp",
      light: "/assets/images/light/architecture-system.webp",
    },
    nexflowArchitecture: {
      dark: "/assets/images/dark/nexflow-architecture.webp",
      light: "/assets/images/light/nexflow-architecture.webp",
    },
    skillsConstellation: {
      dark: "/assets/images/dark/skills-constellation.webp",
      light: "/assets/images/light/skills-constellation.webp",
    },
    dmsWorkflow: {
      dark: "/assets/images/dark/dms-workflow.webp",
      light: "/assets/images/light/dms-workflow.webp",
    },
    atmospheres: {
      hero: {
        dark: "/assets/images/dark/hero-atmosphere.webp",
        light: "/assets/images/light/hero-atmosphere.webp",
      },
      about: {
        dark: "/assets/images/dark/about-atmosphere.webp",
        light: "/assets/images/light/about-atmosphere.webp",
      },
      skills: {
        dark: "/assets/images/dark/skills-atmosphere.webp",
        light: "/assets/images/light/skills-atmosphere.webp",
      },
      experience: {
        dark: "/assets/images/dark/experience-atmosphere.webp",
        light: "/assets/images/light/experience-atmosphere.webp",
      },
      projects: {
        dark: "/assets/images/dark/projects-atmosphere.webp",
        light: "/assets/images/light/projects-atmosphere.webp",
      },
      caseStudy: {
        dark: "/assets/images/dark/case-study-atmosphere.webp",
        light: "/assets/images/light/case-study-atmosphere.webp",
      },
      contact: {
        dark: "/assets/images/dark/contact-arc.webp",
        light: "/assets/images/light/contact-arc.webp",
      },
      footer: {
        dark: "/assets/images/dark/footer-horizon.webp",
        light: "/assets/images/light/footer-horizon.webp",
      },
    },
  },
  nexflowLogoLight: "/assets/images/projects/nexflow/nexflow-logo-light.webp",
  nexflowLogoDark: "/assets/images/projects/nexflow/nexflow-logo-dark.webp",
  nexflowDemo:
    "https://drive.google.com/file/d/1MjIiUnY_rK-srheQCDWrIewo_DptVBE7/view?usp=sharing",
  uvxcelLive: "https://www.uvxcel.com/",
  copyrightYear: 2026,
} as const;

export function getSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/$/, "");
  }
  return "http://localhost:3000";
}
