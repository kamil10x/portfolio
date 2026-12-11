import { Github } from "@/svgs/socials/Github";
import { LeetCode } from "@/svgs/socials/LeetCode";
import { LinkedIn } from "@/svgs/socials/LinkedIn";
import { Mail } from "@/svgs/socials/Mail";

export const heroConfig = {
  name: "Shaik Kamil",
  monogram: "SK",
  description:
    "Computer Science undergraduate building resilient Python backend services and full-stack MERN applications with AI integration.",
  /** First role is shown in the boxed badge; the rest rotate after the "&". */
  primaryRole: "Backend Developer",
  professions: ["Full-Stack Developer", "Systems Builder", "Backend Developer"],
  location: "Bapatla, Andhra Pradesh, India",
  email: "shaik.kamil10@gmail.com",
  phone: "+91 9390541129",
  resume: "/Shaik_Kamil_Resume.pdf",
  resumeFileName: "Shaik_Kamil_Resume.pdf",
  available: "Open to opportunities",
  socialLinks: [
    {
      id: 1,
      name: "Github",
      icon: Github,
      value: "https://github.com/kamil10x",
    },
    {
      id: 2,
      name: "LinkedIn",
      icon: LinkedIn,
      value: "https://www.linkedin.com/in/shaik-kamil-35625038a/",
    },
    {
      id: 3,
      name: "LeetCode",
      icon: LeetCode,
      value: "https://leetcode.com/u/Shaik_Kamil/",
    },
    {
      id: 4,
      name: "Mail",
      icon: Mail,
      value: "mailto:shaik.kamil10@gmail.com",
    },
  ],
};
