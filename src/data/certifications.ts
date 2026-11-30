export interface Certification {
  id: string;
  title: string;
  issuer: string;
  category: string;
  status: 'completed' | 'in-progress';
  description: string;
  highlights: string[];
  credentialUrl?: string; // ⚠️ UPDATE: Add your actual credential URL
  badgeColor: string;
  featured: boolean;
}

export const certifications: Certification[] = [
  {
    id: "sap-genai",
    title: "SAP Certified — Generative AI Developer",
    issuer: "SAP",
    category: "Generative AI / SAP Business AI",
    status: "completed",
    description: "Successfully completed the SAP Generative AI Developer certification, demonstrating knowledge of SAP's generative AI hub, prompt engineering, prompt template development, model selection, and workflow orchestration.",
    highlights: [
      "SAP Generative AI Hub",
      "Prompt Engineering",
      "Prompt Template Development",
      "AI Model Selection & Configuration",
      "Workflow Orchestration with AI",
      "SAP Business AI Integration",
    ],
    // ⚠️ UPDATE: Replace with your actual credential verification URL
    credentialUrl: undefined,
    badgeColor: "#6EE7B7",
    featured: true,
  },
  {
    id: "java-dsa",
    title: "Problem Solving using Java with DSA",
    issuer: "Visiontranz IT Solutions",
    category: "Programming / Algorithms",
    status: "completed",
    description: "Completed intensive training on Problem Solving using Java with Data Structures and Algorithms. Covers core Java programming, essential data structures, and algorithmic problem-solving techniques.",
    highlights: [
      "Core Java Programming",
      "Data Structures (Arrays, Linked Lists, Trees, Graphs)",
      "Sorting & Searching Algorithms",
      "Dynamic Programming",
      "Problem Solving with Java",
    ],
    badgeColor: "#818CF8",
    featured: false,
  },
  {
    id: "ai-robotics-workshop",
    title: "Societal Implications of AI & Robotics",
    issuer: "Vellore Institute of Technology, Chennai",
    category: "AI / Technology",
    status: "completed",
    description: "Attended workshop on Societal Implications of AI & Robotics at VIT Chennai — exploring the broader impact of artificial intelligence and robotics on society, ethics, and industry.",
    highlights: [
      "AI Ethics & Societal Impact",
      "Robotics in Industry",
      "Future of AI Technologies",
      "Policy and Governance of AI",
    ],
    badgeColor: "#F59E0B",
    featured: false,
  },
];
