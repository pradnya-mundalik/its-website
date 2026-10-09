export type Service = {
  number: string;
  title: string;
  description: string;
  points: string[];
  keywords: string[];
};

export type MethodologyStep = {
  number: string;
  title: string;
  description: string;
};

export type MethodologyDetail = {
  details: string;
  outcome: string;
};

export type ApproachStep = {
  number: string;
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    number: "01",
    title: "IT Advisory",
    description:
      "We help you understand your technology environment, identify priorities, and create a practical path forward.",
    points: [
      "IT environment assessment",
      "Requirements discovery",
      "Solution recommendations",
      "Technology roadmap",
    ],
    keywords: ["ASSESS", "PLAN", "ALIGN"],
  },
  {
    number: "02",
    title: "Solution Delivery",
    description:
      "We turn technology plans into working solutions through structured configuration, deployment, integration, and migration.",
    points: [
      "Solution configuration",
      "Deployment planning",
      "System integration",
      "Migration assistance",
    ],
    keywords: ["BUILD", "INTEGRATE", "DEPLOY"],
  },
  {
    number: "03",
    title: "Team Enablement",
    description:
      "We help your teams build the knowledge and confidence they need to use and manage technology effectively.",
    points: [
      "Administrator training",
      "User enablement",
      "Knowledge transfer",
      "Best-practice guidance",
    ],
    keywords: ["LEARN", "ENABLE", "GROW"],
  },
  {
    number: "04",
    title: "Technology Optimization",
    description:
      "We improve existing environments through better configuration, streamlined workflows, stronger visibility, and continuous refinement.",
    points: [
      "Configuration review",
      "Workflow optimization",
      "Performance improvements",
      "Environment health checks",
    ],
    keywords: ["REVIEW", "REFINE", "IMPROVE"],
  },
  {
    number: "05",
    title: "Technology Care",
    description:
      "We continue supporting your environment with practical assistance, troubleshooting, guidance, and ongoing improvements.",
    points: [
      "Technical assistance",
      "Issue resolution",
      "Ongoing guidance",
      "Continuous improvement",
    ],
    keywords: ["SUPPORT", "RESPOND", "EVOLVE"],
  },
];

export const methodology: MethodologyStep[] = [
  {
    number: "01",
    title: "Discovery",
    description:
      "Uncover opportunities and challenges for strategic planning.",
  },
  {
    number: "02",
    title: "Analysis",
    description:
      "Thoroughly examine data and market trends for informed decision-making.",
  },
  {
    number: "03",
    title: "Strategy",
    description:
      "Craft tailored strategies aligned with your business objectives.",
  },
  {
    number: "04",
    title: "Implementation",
    description:
      "Execute plans with precision, integrating technology for optimal results.",
  },
  {
    number: "05",
    title: "Optimization",
    description:
      "Continuously refine strategies for ongoing business efficiency and growth.",
  },
  {
    number: "06",
    title: "Evaluation",
    description:
      "Assess performance metrics to ensure goals are being met effectively.",
  },
  {
    number: "07",
    title: "Advisory",
    description:
      "Receive ongoing expert consultation for sustained success.",
  },
];

export const methodologyDetails: Record<
  string,
  MethodologyDetail
> = {
  "01": {
    details:
      "We begin by understanding your technology environment, business priorities, challenges, and opportunities.",
    outcome:
      "A clear view of your current environment and priorities.",
  },
  "02": {
    details:
      "We examine systems, processes, requirements, data, and gaps to identify what should be improved or changed.",
    outcome:
      "Clear insights that support better decisions.",
  },
  "03": {
    details:
      "We turn our findings into a practical strategy aligned with your business objectives, resources, and long-term goals.",
    outcome:
      "A focused technology roadmap for moving forward.",
  },
  "04": {
    details:
      "We put the plan into action through structured configuration, deployment, integration, and implementation.",
    outcome:
      "Solutions delivered with structure and visibility.",
  },
  "05": {
    details:
      "We continuously refine your environment, workflows, configurations, and processes to improve efficiency.",
    outcome:
      "A more efficient and continuously improving environment.",
  },
  "06": {
    details:
      "We evaluate performance, adoption, and outcomes to confirm what is working and identify additional opportunities.",
    outcome:
      "Better visibility into results and next steps.",
  },
  "07": {
    details:
      "We provide ongoing expert guidance as your technology requirements, business priorities, and environment evolve.",
    outcome:
      "Continuous guidance as your organization grows.",
  },
};

export const approachSteps: ApproachStep[] = [
  {
    number: "01",
    title: "Understand",
    description:
      "We learn your environment, requirements, and business priorities.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We define a practical solution and a clear path to delivery.",
  },
  {
    number: "03",
    title: "Deliver",
    description:
      "We implement the solution with structure, visibility, and care.",
  },
  {
    number: "04",
    title: "Support",
    description:
      "We remain available as your environment and requirements evolve.",
  },
];