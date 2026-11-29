export type Project = {
  title: string;
  description: string;
  tags: string[];
  href?: string;
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  description: string;
};

export type SkillGroup = {
  name: string;
  skills: string[];
};
