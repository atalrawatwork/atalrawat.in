export const SITE = {
  name: "Atal Bihari Rawat",
  shortName: "Atal Rawat",
  url: "https://atalrawat.in",
  title: "Atal Bihari Rawat | Web Developer Jaipur, WordPress & Full Stack Developer",
  description:
    "Atal Bihari Rawat is a Full-Stack Web Developer, WordPress Expert and SEO Specialist in Jaipur, Rajasthan. Custom WordPress, Next.js, React and TypeScript development, plus free online tools.",
  email: process.env.NEXT_PUBLIC_EMAIL ?? "atalrawat.work@gmail.com",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "919782702423",
  github: process.env.NEXT_PUBLIC_GITHUB ?? "",
  sameAs: ["https://goviira.com", "https://fitbyatal.in"],
  keywords: [
    "Web Developer Jaipur",
    "WordPress Developer India",
    "Full Stack Developer",
    "SEO Specialist Jaipur",
    "Next.js Developer",
    "React Developer Jaipur",
    "Free Online Tools",
  ],
} as const;

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/tools", label: "Tools" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const whatsappLink = (text = "Hi Atal, I found your website and want to discuss a project."): string =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
