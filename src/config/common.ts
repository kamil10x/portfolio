import { BriefcaseBusiness, CircleUserRound, ScrollText } from "lucide-react";

import { Home } from "@/svgs/essentials/Home";
import { Project } from "@/svgs/essentials/Project";
import { Github } from "@/svgs/socials/Github";
import { LinkedIn } from "@/svgs/socials/LinkedIn";

export const navItems = [
  { id: 1, name: "Home", icon: Home, value: "/" },
  { id: 2, name: "Projects", icon: Project, value: "/projects" },
  { id: 3, name: "Work", icon: BriefcaseBusiness, value: "/work" },
  { id: 4, name: "Resume", icon: ScrollText, value: "/resume" },
  { id: 5, name: "Contact", icon: CircleUserRound, value: "/contact" },
];

export const navSocialLinks = [
  { id: 1, name: "Github", icon: Github, value: "https://github.com/kamil10x" },
  {
    id: 2,
    name: "LinkedIn",
    icon: LinkedIn,
    value: "https://www.linkedin.com/in/shaik-kamil-35625038a/",
  },
];

export const footerLinks = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Work", href: "/work" },
  { name: "Resume", href: "/resume" },
  { name: "Contact", href: "/contact" },
];

export const contactConfig = {
  title: "Contact",
  desc: "Have a backend role, internship or project in mind? Send a message, or reach me directly by email or phone.",
  from: {
    labels: {
      name: "Name",
      email: "Email",
      phone: "Phone Number",
      message: "Message",
    },
    placeholders: {
      name: "Your name",
      email: "your.email@example.com",
      phone: "+91 98765 43210",
      message: "Tell me about the role or project...",
    },
    submitButton: "Send Message",
    succesMessage: "Thanks for your message! I'll get back to you soon.",
    errorMessage: "Something went wrong. Please try again",
  },
};
