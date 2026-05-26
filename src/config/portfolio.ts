import portfolioDataJson from "./portfolio.json";

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  imagePlaceholderColor: string;
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string[];
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  passingYear: string;
  grade?: string;
  description?: string;
}

export interface Certificate {
  title: string;
  issuer: string;
  date: string;
  verificationUrl?: string;
}

export interface PortfolioData {
  name: string;
  title: string;
  subTitle: string;
  aboutText: string;
  aboutDetails: { label: string; value: string }[];
  whatsappNumber: string;
  socialLinks: {
    github: string;
    linkedin: string;
    email: string;
  };
  skills: {
    category: string;
    items: string[];
  }[];
  experiences: Experience[];
  education: Education[];
  projects: Project[];
  certificates: Certificate[];
}

export const portfolioData: PortfolioData = portfolioDataJson as PortfolioData;
export default portfolioData;
