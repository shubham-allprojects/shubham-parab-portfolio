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
  architectureImage: "/assets/images/architecture/fullstack-architecture.webp",
  waveImage: "/assets/images/visuals/orange-wave.webp",
  gridImage: "/assets/images/visuals/isometric-grid.webp",
  particleImage: "/assets/images/visuals/ember-particles.webp",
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
