export type MethodologyDetail = {
  details: string;
  outcome: string;
};

export type ApproachStep = {
  number: string;
  title: string;
  description: string;
};


export type Service = {
  number: string;
  title: string;
  description: string;
  points: string[];
  keywords: string[];
};

export const services: Service[] = [
  {
    number: "01",
    title: "Strategic Consultation",
    description:
      "We assess your IT environment, understand your priorities, and create a practical technology roadmap aligned with your business goals.",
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
    title: "Tailored Implementation",
    description:
      "We turn your technology strategy into working solutions through thoughtful configuration, deployment, integration, and migration.",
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
    title: "Solution Optimization",
    description:
      "We continuously improve your technology environment to increase efficiency, automation, visibility, and overall performance.",
    points: [
      "Configuration review",
      "Workflow optimization",
      "Automation improvements",
      "Performance tuning",
    ],
    keywords: ["REVIEW", "REFINE", "IMPROVE"],
  },
  {
    number: "05",
    title: "Continuous Support",
    description:
      "Our support continues beyond deployment with troubleshooting, practical guidance, and ongoing improvements as your environment evolves.",
    points: [
      "Ongoing technical assistance",
      "Issue resolution",
      "Practical guidance",
      "Continuous improvement",
    ],
    keywords: ["SUPPORT", "RESPOND", "EVOLVE"],
  },
];


export type MethodologyStep = {
number: string;
title: string;
description: string;
color: "yellow" | "blue";
};

export const methodology: MethodologyStep[] = [
{
number: "01",
title: "Discovery",
description:
"We begin by understanding your technology environment, business priorities, challenges, and opportunities.",
color: "yellow",
},
{
number: "02",
title: "Assessment",
description:
"We examine your existing systems, workflows, infrastructure, and technology requirements to identify areas for improvement.",
color: "blue",
},
{
number: "03",
title: "Strategy",
description:
"We create a practical technology strategy aligned with your business objectives, priorities, and long-term direction.",
color: "yellow",
},
{
number: "04",
title: "Implementation",
description:
"We turn the strategy into reality through careful deployment, configuration, integration, and solution delivery.",
color: "blue",
},
{
number: "05",
title: "Optimization",
description:
"We continuously refine your technology environment to improve efficiency, automation, visibility, and performance.",
color: "yellow",
},
{
number: "06",
title: "Evaluation",
description:
"We monitor results and evaluate performance to ensure your technology continues to support your business goals.",
color: "blue",
},
{
number: "07",
title: "Continuous Support",
description:
"We remain alongside your team with ongoing guidance, troubleshooting, improvements, and technology support.",
color: "yellow",
},
];


export const methodologyDetails: Record<
  string,
  MethodologyDetail
> = {
  "01": {
    details:
      "We assess your IT environment, understand your priorities, and create a practical technology roadmap aligned with your business goals.",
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