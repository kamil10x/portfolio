export type Stat = {
  label: string;
  value: string;
  hint: string;
};

export const proofOfWork = {
  leetcode: {
    profile: "https://leetcode.com/u/Shaik_Kamil/",
    medal: "https://leetcode.com/medal/?showImg=0&id=11060362&isLevel=false",
  },
  stats: [
    { label: "Coding contest", value: "2nd", hint: "College-level, 2nd Place" },
    { label: "CGPA", value: "9.4", hint: "out of 10" },
  ] satisfies Stat[],
  achievement: "2nd Place at College-Level Coding Contest",
};

export const education = [
  {
    institution: "Bapatla Engineering College",
    degree: "B.Tech in Computer Science and Engineering",
    duration: "2024 - 2028 (Expected)",
    note: "CGPA: 9.4 / 10",
  },
];

export const certifications = [
  {
    name: "Oracle Cloud Infrastructure Certified AI Foundations Associate",
    issuer: "Oracle University",
    date: "July 2026",
    credentialId: "103478905OCI26AICFA",
  },
];
