import {
  ShieldCheck,
  Package,
  Laptop,
  MonitorSmartphone,
  Usb,
  BarChart3,
  Network,
  Users,
  Lock,
  Activity,
  FileSearch,
  KeyRound,
} from "lucide-react";

export type Feature = {
  title: string;
  description: string;
};

export type Product = {
  slug: string;
  title: string;
  badge: string;
  description: string;
  heroImage: string;

  features: Feature[];

  benefits: string[];

  platforms: string[];

  faqs: {
    question: string;
    answer: string;
  }[];
};

export const products: Record<string, Product> = {
  "endpoint-central": {
    slug: "endpoint-central",

    title: "ManageEngine Endpoint Central",

    badge: "Unified Endpoint Management",

    description:
      "Manage, secure and monitor Windows, macOS, Linux and mobile devices from a single console with automated patching, software deployment and remote troubleshooting.",

    heroImage: "/images/products/endpoint-central-icon.png",

    features: [
  {
    title: "Patch Management",
    description:
      "Automatically deploy security patches across Windows, macOS and Linux.",
  },
  {
    title: "Software Deployment",
    description:
      "Install and update applications remotely with centralized automation.",
  },
  {
    title: "Asset Management",
    description:
      "Maintain complete hardware and software inventory.",
  },
  {
    title: "Remote Troubleshooting",
    description:
      "Securely access endpoints for faster issue resolution.",
  },
  {
    title: "Device Control",
    description:
      "Restrict USB devices and removable media.",
  },
  {
    title: "Reports & Compliance",
    description:
      "Generate detailed compliance and endpoint health reports.",
  },
],

    benefits: [
      "Automate repetitive IT tasks",
      "Improve endpoint security",
      "Support remote workforce",
      "Reduce operational costs",
      "Increase IT productivity",
      "Centralized endpoint visibility",
    ],

    platforms: [
      "Windows",
      "macOS",
      "Linux",
      "Android",
      "iOS",
      "ChromeOS",
    ],

    faqs: [
      {
        question: "What is Endpoint Central?",
        answer:
          "Endpoint Central is a unified endpoint management solution that helps organizations manage desktops, laptops, servers and mobile devices from a centralized console.",
      },
      {
        question: "Does it support remote devices?",
        answer:
          "Yes. Endpoint Central can manage both on-premises and remote endpoints securely.",
      },
      {
        question: "Can it deploy software automatically?",
        answer:
          "Yes. It supports automated software deployment and patch management.",
      },
    ],
  },

 "servicedesk-plus": {
  slug: "servicedesk-plus",

  title: "ManageEngine ServiceDesk Plus",

  badge: "IT Service Management",

  description:
    "A complete ITSM solution that helps IT teams manage incidents, service requests, assets, problems, changes and CMDB from a single platform.",

  heroImage: "/images/products/endpoint-central-icon.png",

  features: [
    {
      title: "Incident Management",
      description:
        "Resolve IT issues faster with intelligent ticket management."
    },
    {
      title: "Service Catalog",
      description:
        "Provide employees with a self-service portal and predefined services."
    },
    {
      title: "Asset Management",
      description:
        "Track IT assets throughout their complete lifecycle."
    },
    {
      title: "Change Management",
      description:
        "Plan, approve and implement IT changes efficiently."
    },
    {
      title: "Problem Management",
      description:
        "Identify root causes and prevent recurring incidents."
    },
    {
      title: "CMDB",
      description:
        "Visualize relationships between assets and services."
    }
  ],

  benefits: [
    "Improve IT service delivery",
    "Reduce ticket resolution time",
    "Automate repetitive workflows",
    "Increase user satisfaction",
    "Centralize IT operations",
    "Better SLA compliance"
  ],

  platforms: [
    "Windows",
    "Linux",
    "Cloud",
    "On-Premises"
  ],

  faqs: [
    {
      question: "What is ServiceDesk Plus?",
      answer:
        "ServiceDesk Plus is an IT service management solution based on ITIL best practices."
    },
    {
      question: "Does it include asset management?",
      answer:
        "Yes. It provides integrated IT asset management and CMDB."
    },
    {
      question: "Can users raise requests through a portal?",
      answer:
        "Yes. Employees can submit incidents and service requests using the self-service portal."
    }
  ]
},

 "opmanager": {
  slug: "opmanager",

  title: "ManageEngine OpManager",

  badge: "Network Monitoring",

  description:
    "Comprehensive network monitoring software that provides real-time visibility into network devices, servers, virtual machines and applications to ensure high availability and performance.",

  heroImage: "/images/products/endpoint-central-icon.png",

  features: [
    {
      title: "Network Monitoring",
      description:
        "Monitor routers, switches, firewalls and wireless devices from a centralized dashboard."
    },
    {
      title: "Server Monitoring",
      description:
        "Track the health and performance of Windows, Linux and physical servers."
    },
    {
      title: "Virtualization Monitoring",
      description:
        "Monitor VMware, Hyper-V and virtual infrastructure in real time."
    },
    {
      title: "Bandwidth Analysis",
      description:
        "Identify bandwidth usage trends and detect network bottlenecks quickly."
    },
    {
      title: "Fault Management",
      description:
        "Receive instant alerts and notifications before issues impact business operations."
    },
    {
      title: "Performance Reports",
      description:
        "Generate detailed reports and dashboards for capacity planning and optimization."
    }
  ],

  benefits: [
    "Monitor your entire network from one console",
    "Reduce downtime with proactive alerts",
    "Improve network performance",
    "Troubleshoot issues faster",
    "Gain complete infrastructure visibility",
    "Simplify capacity planning"
  ],

  platforms: [
    "Windows",
    "Linux",
    "VMware",
    "Hyper-V",
    "Cisco",
    "AWS",
    "Azure"
  ],

  faqs: [
    {
      question: "What is OpManager?",
      answer:
        "OpManager is a comprehensive network monitoring solution that helps organizations monitor the health, availability and performance of their IT infrastructure."
    },
    {
      question: "Can OpManager monitor servers?",
      answer:
        "Yes. It monitors Windows, Linux, physical servers, virtual machines and cloud environments."
    },
    {
      question: "Does OpManager support real-time alerts?",
      answer:
        "Yes. It provides instant alerts through email, SMS and other notification channels when performance thresholds are exceeded."
    }
  ]
},

 "admanager-plus": {
  slug: "admanager-plus",

  title: "ManageEngine ADManager Plus",

  badge: "Active Directory Management",

  description:
    "Simplify Active Directory administration with user provisioning, automation, delegation, reporting and Office 365 management from a single console.",

  heroImage: "/images/products/endpoint-central-icon.png",

  features: [
    {
      title: "User Provisioning",
      description:
        "Create, modify and disable Active Directory users in bulk."
    },
    {
      title: "Group Management",
      description:
        "Manage security groups and distribution groups with ease."
    },
    {
      title: "Automation",
      description:
        "Automate repetitive Active Directory administration tasks."
    },
    {
      title: "Delegation",
      description:
        "Delegate AD management securely without granting full admin rights."
    },
    {
      title: "Reporting",
      description:
        "Generate over 200 pre-built Active Directory reports."
    },
    {
      title: "Office 365 Management",
      description:
        "Manage Microsoft 365 users and licenses alongside Active Directory."
    }
  ],

  benefits: [
    "Reduce administrative effort",
    "Automate user lifecycle management",
    "Improve security through delegation",
    "Simplify compliance reporting",
    "Manage AD and Microsoft 365 together",
    "Save time with bulk operations"
  ],

  platforms: [
    "Windows Server",
    "Active Directory",
    "Microsoft 365",
    "Exchange"
  ],

  faqs: [
    {
      question: "What is ADManager Plus?",
      answer:
        "ADManager Plus is a web-based Active Directory management and reporting solution."
    },
    {
      question: "Can it automate user creation?",
      answer:
        "Yes. It supports automated user provisioning, modification and deprovisioning."
    },
    {
      question: "Does it support Microsoft 365?",
      answer:
        "Yes. It provides integrated Microsoft 365 administration and reporting."
    }
  ]
},

 "log360": {
  slug: "log360",

  title: "ManageEngine Log360",

  badge: "SIEM & Log Management",

  description:
    "An integrated SIEM solution that provides log management, threat detection, security analytics, compliance reporting and real-time incident response.",

  heroImage: "/images/products/endpoint-central-icon.png",

  features: [
    {
      title: "Centralized Log Management",
      description:
        "Collect and manage logs from servers, firewalls, databases, applications and cloud services."
    },
    {
      title: "Real-time Threat Detection",
      description:
        "Identify suspicious activities using built-in threat intelligence and correlation rules."
    },
    {
      title: "Security Analytics",
      description:
        "Gain visibility into security events with advanced analytics and dashboards."
    },
    {
      title: "Compliance Reporting",
      description:
        "Generate ready-made reports for GDPR, HIPAA, PCI DSS, ISO 27001 and more."
    },
    {
      title: "File Integrity Monitoring",
      description:
        "Detect unauthorized file modifications across critical systems."
    },
    {
      title: "Incident Response",
      description:
        "Respond quickly with alerts, workflows and automated actions."
    }
  ],

  benefits: [
    "Improve security visibility",
    "Detect threats in real time",
    "Meet compliance requirements",
    "Reduce incident response time",
    "Centralize security logs",
    "Strengthen audit readiness"
  ],

  platforms: [
    "Windows",
    "Linux",
    "Cloud",
    "Microsoft 365",
    "AWS",
    "Azure"
  ],

  faqs: [
    {
      question: "What is Log360?",
      answer:
        "Log360 is a unified SIEM and log management platform for monitoring, analyzing and securing enterprise IT environments."
    },
    {
      question: "Does Log360 support compliance reporting?",
      answer:
        "Yes. It includes predefined compliance reports for standards such as GDPR, HIPAA, PCI DSS and ISO 27001."
    },
    {
      question: "Can Log360 detect cyber threats?",
      answer:
        "Yes. It provides real-time threat detection using correlation rules, threat intelligence and behavioral analytics."
    }
  ]
},

 "pam360": {
  slug: "pam360",

  title: "ManageEngine PAM360",

  badge: "Privileged Access Management",

  description:
    "Secure privileged accounts, credentials and remote sessions with enterprise-grade privileged access management and auditing.",

  heroImage: "/images/products/endpoint-central-icon.png",

  features: [
    {
      title: "Password Vault",
      description:
        "Securely store and manage privileged passwords in an encrypted vault."
    },
    {
      title: "Remote Session Management",
      description:
        "Launch and monitor privileged remote sessions without exposing credentials."
    },
    {
      title: "Access Control",
      description:
        "Grant privileged access using role-based permissions and approval workflows."
    },
    {
      title: "Session Recording",
      description:
        "Record and audit privileged sessions for compliance and security."
    },
    {
      title: "Credential Rotation",
      description:
        "Automatically rotate passwords to reduce security risks."
    },
    {
      title: "Audit & Compliance",
      description:
        "Track privileged activities with comprehensive audit logs and reports."
    }
  ],

  benefits: [
    "Protect privileged accounts",
    "Eliminate password sharing",
    "Meet compliance requirements",
    "Improve security visibility",
    "Reduce insider threats",
    "Automate credential management"
  ],

  platforms: [
    "Windows",
    "Linux",
    "Active Directory",
    "VMware",
    "Cloud",
    "Databases"
  ],

  faqs: [
    {
      question: "What is PAM360?",
      answer:
        "PAM360 is a privileged access management solution that secures, manages and monitors privileged accounts and credentials."
    },
    {
      question: "Does PAM360 record remote sessions?",
      answer:
        "Yes. It records and audits privileged sessions for security and compliance."
    },
    {
      question: "Can passwords be rotated automatically?",
      answer:
        "Yes. PAM360 supports scheduled and automatic password rotation for managed resources."
    }
  ]
},
};