export interface SkillCategory {
  id: string;
  label: string;
  skills: Skill[];
}

export interface Skill {
  name: string;
  icon?: string;
  level: 'expert' | 'proficient' | 'familiar';
}

export const skillCategories: SkillCategory[] = [
  {
    id: "sap",
    label: "SAP & Enterprise",
    skills: [
      { name: "SAP ABAP", level: "proficient" },
      { name: "SAP OData", level: "proficient" },
      { name: "SAP Gateway", level: "proficient" },
      { name: "RFC / BAPIs", level: "proficient" },
      { name: "RICEFW", level: "proficient" },
      { name: "SAP UI5", level: "familiar" },
      { name: "SAP Fiori", level: "familiar" },
    ],
  },
  {
    id: "languages",
    label: "Languages",
    skills: [
      { name: "Java", level: "expert" },
      { name: "JavaScript", level: "proficient" },
      { name: "TypeScript", level: "familiar" },
      { name: "SQL", level: "proficient" },
      { name: "C", level: "familiar" },
      { name: "Python", level: "familiar" },
    ],
  },
  {
    id: "frameworks",
    label: "Frameworks",
    skills: [
      { name: "Spring Boot", level: "proficient" },
      { name: "Angular", level: "familiar" },
      { name: "React", level: "familiar" },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    skills: [
      { name: "MySQL", level: "proficient" },
      { name: "PostgreSQL", level: "proficient" },
      { name: "Supabase", level: "familiar" },
    ],
  },
  {
    id: "tools",
    label: "Tools & Platforms",
    skills: [
      { name: "Git", level: "proficient" },
      { name: "GitHub", level: "proficient" },
      { name: "Postman", level: "proficient" },
      { name: "SAP Logon", level: "proficient" },
      { name: "VS Code", level: "expert" },
      { name: "IntelliJ IDEA", level: "proficient" },
    ],
  },
];

export const levelLabel: Record<string, string> = {
  expert: "Expert",
  proficient: "Proficient",
  familiar: "Familiar",
};
