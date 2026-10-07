"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import emailjs from "@emailjs/browser";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";

import styles from "./SolutionProductsPage.module.css";

import {
  getCountries,
  getCountryCallingCode,
  isValidPhoneNumber,
  parsePhoneNumberFromString,
  Country
} from "libphonenumber-js";

type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  details: string;
  features: string[];
};

type Solution = {
  title: string;
  description: string;
  products: Product[];
};

/*
 * Full country list from libphonenumber-js.
 * US is placed first so it is the default option.
 */
const countries: Country[] = [
  "US",
  ...getCountries().filter(
    (country) => country !== "US"
  ),
];

/*
 * Get country name using browser internationalization.
 */
const getCountryName = (country: Country) => {
  try {
    const regionNames = new Intl.DisplayNames(["en"], {
      type: "region",
    });

    return regionNames.of(country) ?? country;
  } catch {
    return country;
  }
};

const solutionData: Record<string, Solution> = {
  "identity-and-access-management": {
    title: "Identity & Access Management",
    description:
      "Secure identities, control access, manage directories, protect privileged accounts, and strengthen identity security across your organization.",

    products: [
      {
        id: "admanager-plus",
        name: "ADManager Plus",
        category: "Active Directory Management",
        description:
          "Active Directory, Microsoft 365, and Exchange management and reporting.",
        details:
          "ADManager Plus helps IT teams simplify identity lifecycle management across Active Directory, Microsoft 365, and Exchange. It supports user provisioning and deprovisioning, bulk administration, workflow automation, reporting, and delegated administration.",
        features: [
          "Active Directory user and group management",
          "User provisioning and deprovisioning",
          "Microsoft 365 management",
          "Exchange management",
          "Workflow automation",
          "Identity and access reporting",
        ],
      },

      {
        id: "adaudit-plus",
        name: "ADAudit Plus",
        category: "Active Directory Auditing",
        description:
          "Audit Active Directory, Microsoft Entra ID, file servers, Windows servers, and workstations.",
        details:
          "ADAudit Plus provides visibility into changes, authentication activity, file access, account behavior, and other important events across Active Directory and connected environments.",
        features: [
          "Active Directory auditing",
          "Microsoft Entra ID auditing",
          "Logon and authentication monitoring",
          "File server auditing",
          "User activity monitoring",
          "Compliance reporting",
        ],
      },

      {
        id: "adselfservice-plus",
        name: "ADSelfService Plus",
        category: "Identity Security",
        description:
          "Secure identity access with adaptive MFA, single sign-on, and self-service password management.",
        details:
          "ADSelfService Plus helps organizations provide secure and convenient access to enterprise resources while reducing password-related help desk requests.",
        features: [
          "Self-service password reset",
          "Account unlock",
          "Multi-factor authentication",
          "Single sign-on",
          "Password policy enforcement",
          "Workforce self-service",
        ],
      },

      {
        id: "exchange-reporter-plus",
        name: "Exchange Reporter Plus",
        category: "Microsoft Exchange Management",
        description:
          "Reporting, auditing, monitoring, and analysis for Exchange environments.",
        details:
          "Exchange Reporter Plus provides reporting and auditing capabilities for Microsoft Exchange environments, including mailbox activity, configuration, mail traffic, and administrative activity.",
        features: [
          "Exchange reporting",
          "Mailbox monitoring",
          "Exchange auditing",
          "Mail traffic analysis",
          "Scheduled reports",
          "Activity monitoring",
        ],
      },

      {
        id: "recoverymanager-plus",
        name: "RecoveryManager Plus",
        category: "Backup & Recovery",
        description:
          "Backup and recovery for Active Directory, Microsoft 365, Exchange, and supported environments.",
        details:
          "RecoveryManager Plus helps organizations protect critical directory and cloud data through backup and granular recovery capabilities.",
        features: [
          "Active Directory backup",
          "Microsoft 365 backup",
          "Exchange backup",
          "Granular recovery",
          "Scheduled backups",
          "Disaster recovery",
        ],
      },

      {
        id: "ad360",
        name: "AD360",
        category: "Identity Governance",
        description:
          "Workforce identity and access management for hybrid identity environments.",
        details:
          "AD360 brings identity lifecycle management, Active Directory management, auditing, self-service, reporting, and Microsoft environment management together.",
        features: [
          "Identity lifecycle management",
          "Active Directory management",
          "Identity auditing",
          "Self-service password management",
          "Microsoft 365 management",
          "Identity reporting",
        ],
      },

      {
        id: "identity360",
        name: "Identity360",
        category: "Cloud Identity",
        description:
          "Cloud-native identity and access management for workforce identities.",
        details:
          "Identity360 provides cloud-based identity capabilities for organizations managing workforce access across applications and resources.",
        features: [
          "Cloud identity management",
          "Workforce identity management",
          "Access management",
          "Authentication controls",
          "Application access",
          "Identity visibility",
        ],
      },

      {
        id: "m365-manager-plus",
        name: "M365 Manager Plus",
        category: "Microsoft 365 Management",
        description:
          "Manage, monitor, audit, report, and automate Microsoft 365 environments.",
        details:
          "M365 Manager Plus provides centralized management and reporting capabilities for Microsoft 365 services.",
        features: [
          "Microsoft 365 management",
          "Microsoft 365 reporting",
          "Audit and monitoring",
          "User management",
          "Activity reports",
          "Administrative automation",
        ],
      },

      {
        id: "identity-access",
        name: "Identity Access",
        category: "Access Management",
        description:
          "Cloud-based access management for applications and modern workforce environments.",
        details:
          "Identity Access provides access management capabilities that help organizations control how users access applications and resources.",
        features: [
          "Cloud access management",
          "Application access control",
          "Identity-based access",
          "Authentication management",
          "Access visibility",
          "Workforce access",
        ],
      },

      {
        id: "pam360",
        name: "PAM360",
        category: "Privileged Access Management",
        description:
          "Unified privileged access management for critical enterprise systems.",
        details:
          "PAM360 helps organizations secure privileged accounts, credentials, sessions, and access to critical infrastructure.",
        features: [
          "Privileged account management",
          "Credential management",
          "Privileged session monitoring",
          "Remote privileged access",
          "Access control",
          "Privileged activity auditing",
        ],
      },

      {
        id: "password-manager-pro",
        name: "Password Manager Pro",
        category: "Privileged Password Management",
        description:
          "Enterprise password management for privileged accounts and sensitive credentials.",
        details:
          "Password Manager Pro provides centralized storage, management, and control of privileged passwords and sensitive credentials.",
        features: [
          "Privileged password management",
          "Secure credential vault",
          "Password rotation",
          "Access control",
          "Credential auditing",
          "Privileged account security",
        ],
      },

      {
        id: "access-manager-plus",
        name: "Access Manager Plus",
        category: "Privileged Remote Access",
        description:
          "Secure remote access and privileged session management.",
        details:
          "Access Manager Plus helps organizations provide controlled remote access to critical systems while maintaining visibility into privileged sessions.",
        features: [
          "Secure remote access",
          "Privileged session management",
          "Remote administration",
          "Access control",
          "Session monitoring",
          "Activity auditing",
        ],
      },

      {
        id: "key-manager-plus",
        name: "Key Manager Plus",
        category: "Key & Certificate Management",
        description:
          "Manage SSH keys and SSL/TLS certificates throughout their lifecycle.",
        details:
          "Key Manager Plus helps organizations discover, manage, monitor, and control SSH keys and SSL/TLS certificates across their infrastructure.",
        features: [
          "SSH key management",
          "SSL/TLS certificate management",
          "Certificate discovery",
          "Certificate monitoring",
          "Key lifecycle management",
          "Expiry monitoring",
        ],
      },
    ],
  },

  "unified-service-management": {
    title: "Unified Service Management",
    description:
      "Bring service requests, incidents, assets, and support operations together through a connected service management environment.",

    products: [
      {
        id: "servicedesk-plus",
        name: "ServiceDesk Plus",
        category: "Service Management",
        description:
          "Unified service management for IT and business service delivery.",
        details:
          "ServiceDesk Plus brings together service desk operations, incidents, service requests, assets, changes, problems, workflows, and reporting.",
        features: [
          "Incident management",
          "Service request management",
          "IT asset management",
          "Change management",
          "Problem management",
          "Service workflows",
        ],
      },

      {
        id: "supportcenter-plus",
        name: "SupportCenter Plus",
        category: "Customer Support",
        description:
          "Manage customer support requests, accounts, contracts, and service relationships.",
        details:
          "SupportCenter Plus provides customer support teams with tools to organize requests, contracts, accounts, and service interactions.",
        features: [
          "Customer request management",
          "Account management",
          "Customer support",
          "Contract management",
          "Service workflows",
          "Support reporting",
        ],
      },

      {
        id: "assetexplorer",
        name: "AssetExplorer",
        category: "IT Asset Management",
        description:
          "Track and manage IT hardware and software assets throughout their lifecycle.",
        details:
          "AssetExplorer helps organizations discover, track, manage, and maintain IT assets throughout their lifecycle.",
        features: [
          "Hardware asset management",
          "Software asset management",
          "Asset lifecycle management",
          "Contract management",
          "Configuration management",
          "Asset reporting",
        ],
      },
    ],
  },

  "endpoint-management-and-security": {
    title: "Endpoint Management & Security",
    description:
      "Manage desktops, laptops, mobile devices, applications, patches, and endpoint security from a centralized environment.",

    products: [
      {
        id: "endpoint-central",
        name: "Endpoint Central",
        category: "Endpoint management & security",
        description:
          "Unified endpoint management and security for desktops, laptops, servers, mobile devices, and modern endpoints.",
        details:
          "Endpoint Central brings endpoint management, patching, software deployment, asset management, remote control, mobile device management, and security capabilities into one platform.",
        features: [
          "Unified endpoint management",
          "Patch management",
          "Software deployment",
          "IT asset management",
          "Remote device management",
          "Mobile device management",
        ],
      },
      {
        id: "mobile-device-manager-plus",
        name: "Mobile Device Manager Plus",
        category: "Mobile device management",
        description:
          "Manage, secure, and monitor corporate and personal mobile devices from a centralized platform.",
        details:
          "Mobile Device Manager Plus provides centralized management for mobile devices, applications, configurations, and security policies across supported platforms.",
        features: [
          "Mobile device management",
          "Application management",
          "Device enrollment",
          "Security policies",
          "Remote device actions",
          "Mobile compliance",
        ],
      },
      {
        id: "patch-manager-plus",
        name: "Patch Manager Plus",
        category: "Patch management",
        description:
          "Automate patch management across operating systems and third-party applications.",
        details:
          "Patch Manager Plus helps IT teams discover missing patches, automate deployment, monitor compliance, and maintain endpoint security across multiple operating systems.",
        features: [
          "Automated patch deployment",
          "Multi-platform patching",
          "Third-party application patching",
          "Patch compliance",
          "Patch testing",
          "Deployment policies",
        ],
      },
      {
        id: "patch-connect-plus",
        name: "Patch Connect Plus",
        category: "Third-party patching",
        description:
          "Simplify third-party application patching through Microsoft Configuration Manager and Intune.",
        details:
          "Patch Connect Plus integrates third-party patch management with existing Microsoft endpoint management environments to simplify application update deployment.",
        features: [
          "Third-party patching",
          "Microsoft Configuration Manager integration",
          "Microsoft Intune integration",
          "Patch automation",
          "Application update management",
          "Centralized deployment",
        ],
      },
      {
        id: "os-deployer",
        name: "OS Deployer",
        category: "Operating system deployment",
        description:
          "Automate operating system imaging and deployment across organizational endpoints.",
        details:
          "OS Deployer helps administrators create standardized operating system images and deploy them across devices while reducing manual deployment effort.",
        features: [
          "OS imaging",
          "Automated deployment",
          "Device provisioning",
          "Image management",
          "Driver management",
          "Centralized deployment",
        ],
      },
      {
        id: "remote-access-plus",
        name: "Remote Access Plus",
        category: "Remote troubleshooting",
        description:
          "Remotely troubleshoot and resolve endpoint issues with integrated diagnostic tools.",
        details:
          "Remote Access Plus enables IT technicians to remotely troubleshoot endpoints, collaborate with users, transfer files, and use built-in system tools.",
        features: [
          "Remote troubleshooting",
          "Remote desktop",
          "System diagnostics",
          "File transfer",
          "Multi-user collaboration",
          "Remote administration",
        ],
      },
      {
        id: "vulnerability-manager-plus",
        name: "Vulnerability Manager Plus",
        category: "Vulnerability management",
        description:
          "Identify, prioritize, and remediate endpoint vulnerabilities across your organization.",
        details:
          "Vulnerability Manager Plus helps security and IT teams identify vulnerabilities, prioritize risks, and coordinate remediation across managed endpoints.",
        features: [
          "Vulnerability assessment",
          "Risk prioritization",
          "Security misconfiguration detection",
          "Patch remediation",
          "Threat-based assessment",
          "Endpoint security",
        ],
      },
      {
        id: "device-control-plus",
        name: "Device Control Plus",
        category: "Device security",
        description:
          "Control removable devices and peripherals to reduce data theft and endpoint risks.",
        details:
          "Device Control Plus gives administrators centralized control over USB devices and other peripherals connected to organizational endpoints.",
        features: [
          "USB device control",
          "Peripheral management",
          "Access policies",
          "Device restrictions",
          "Data theft prevention",
          "Centralized control",
        ],
      },
      {
        id: "application-control-plus",
        name: "Application Control Plus",
        category: "Application security",
        description:
          "Control which applications can run on organizational endpoints.",
        details:
          "Application Control Plus helps organizations control application execution, reduce unauthorized software risks, and strengthen endpoint security.",
        features: [
          "Application whitelisting",
          "Application control",
          "Unauthorized software blocking",
          "Policy-based access",
          "Endpoint privilege control",
          "Centralized management",
        ],
      },
      {
        id: "browser-security-plus",
        name: "Browser Security Plus",
        category: "Browser security",
        description:
          "Secure enterprise browsers and manage browser configurations across endpoints.",
        details:
          "Browser Security Plus helps administrators configure, secure, and monitor enterprise browser environments from a centralized console.",
        features: [
          "Browser configuration",
          "Browser security policies",
          "Extension management",
          "Browser lockdown",
          "Activity monitoring",
          "Centralized browser management",
        ],
      },
      {
        id: "endpoint-dlp-plus",
        name: "Endpoint DLP Plus",
        category: "Data loss prevention",
        description:
          "Protect sensitive information and reduce data leakage from endpoint devices.",
        details:
          "Endpoint DLP Plus helps organizations identify and protect sensitive data while applying policies that reduce unauthorized data movement from endpoints.",
        features: [
          "Sensitive data discovery",
          "Data loss prevention",
          "Data transfer controls",
          "Endpoint monitoring",
          "Policy enforcement",
          "Compliance support",
        ],
      },
      {
        id: "ransomware-protection-plus",
        name: "Ransomware Protection Plus",
        category: "Ransomware protection",
        description:
          "Detect and mitigate ransomware activity while helping protect critical endpoint data.",
        details:
          "Ransomware Protection Plus provides endpoint-focused protection designed to detect ransomware behavior and support recovery from malicious file activity.",
        features: [
          "Ransomware detection",
          "Real-time protection",
          "File recovery",
          "Suspicious activity monitoring",
          "Endpoint protection",
          "Automated response",
        ],
      },
      {
        id: "malware-protection-plus",
        name: "Malware Protection Plus",
        category: "Malware protection",
        description:
          "Protect endpoints against malware and other malicious software threats.",
        details:
          "Malware Protection Plus provides endpoint malware protection designed to detect and prevent malicious software and help reduce the risk of endpoint compromise.",
        features: [
          "Malware detection",
          "Real-time protection",
          "Threat prevention",
          "Endpoint scanning",
          "Malicious file detection",
          "Security monitoring",
        ],
      },
      {
        id: "endpoint-central-edr",
        name: "Endpoint Central EDR",
        category: "Endpoint detection & response",
        description:
          "Strengthen endpoint security with detection, investigation, and automated response capabilities.",
        details:
          "Endpoint Central EDR adds endpoint detection and response capabilities for identifying suspicious activity and supporting security investigation and remediation.",
        features: [
          "Endpoint detection",
          "Threat investigation",
          "Security monitoring",
          "Incident response",
          "Automated remediation",
          "Endpoint threat visibility",
        ],
      },
    ],
  },

  "it-operations-and-monitoring": {
    title: "IT Operations & Monitoring",
    description:
      "Monitor infrastructure, applications, networks, cloud environments, and IT operations from a connected set of monitoring and observability solutions.",

    products: [
      {
        id: "opmanager-nexus",
        name: "OpManager Nexus",
        category: "IT operations & observability",
        description:
          "Full-stack IT operations management and observability across applications, infrastructure, networks, cloud environments, and security layers.",
        details:
          "OpManager Nexus brings application, infrastructure, network, bandwidth, configuration, IP address, switch-port, and firewall management capabilities into a unified observability platform. It is designed to correlate data across IT layers and help teams identify performance issues and operational problems faster.",
        features: [
          "Full-stack IT observability",
          "Application performance monitoring",
          "Infrastructure monitoring",
          "Network performance monitoring",
          "Bandwidth and traffic management",
          "Configuration and compliance management",
          "IP address, switch-port and firewall management",
          "AI-assisted anomaly detection and operational insights",
        ],
      },
      {
        id: "site24x7",
        name: "Site24x7",
        category: "Digital experience & observability",
        description:
          "Cloud-based monitoring for websites, applications, servers, networks, cloud services, and digital experiences.",
        details:
          "Site24x7 provides unified monitoring across websites, applications, servers, networks, cloud resources, and user experiences. It brings metrics, logs, traces, and monitoring data together to help teams identify performance issues and improve digital service availability.",
        features: [
          "Website monitoring",
          "Application performance monitoring",
          "Server monitoring",
          "Cloud monitoring",
          "Network monitoring",
          "Real user monitoring",
          "Synthetic transaction monitoring",
          "Log and infrastructure visibility",
        ],
      },
      {
        id: "opmanager",
        name: "OpManager",
        category: "Network & infrastructure monitoring",
        description:
          "Monitor networks, servers, storage, virtual environments, and critical infrastructure performance.",
        details:
          "OpManager provides centralized infrastructure monitoring for network devices, servers, storage, virtual machines, and other IT resources. It helps administrators track availability, performance, faults, and resource utilization from a single console.",
        features: [
          "Network monitoring",
          "Server monitoring",
          "Storage monitoring",
          "Virtualization monitoring",
          "Performance monitoring",
          "Fault management",
          "Threshold-based alerts",
          "Network discovery and visualization",
        ],
      },
      {
        id: "applications-manager",
        name: "Applications Manager",
        category: "Application performance monitoring",
        description:
          "Monitor applications, databases, servers, cloud resources, and application infrastructure.",
        details:
          "Applications Manager provides application and infrastructure performance visibility, helping IT teams identify application slowdowns, resource bottlenecks, availability issues, and performance problems across business-critical environments.",
        features: [
          "Application performance monitoring",
          "Database monitoring",
          "Server monitoring",
          "Cloud monitoring",
          "Application availability monitoring",
          "Performance analytics",
          "Dependency visibility",
          "Application troubleshooting",
        ],
      },
      {
        id: "netflow-analyzer",
        name: "NetFlow Analyzer",
        category: "Bandwidth & traffic analysis",
        description:
          "Analyze network bandwidth, traffic patterns, applications, conversations, and utilization.",
        details:
          "NetFlow Analyzer provides visibility into network traffic and bandwidth utilization using flow technologies. It helps administrators understand traffic patterns, identify bandwidth consumers, investigate bottlenecks, and support capacity planning.",
        features: [
          "Bandwidth monitoring",
          "Network traffic analysis",
          "Application traffic visibility",
          "Top source and destination analysis",
          "Capacity planning",
          "Traffic reporting",
          "Flow-based monitoring",
          "Network behavior visibility",
        ],
      },
      {
        id: "digital-risk-analyzer",
        name: "Digital Risk Analyzer",
        category: "Digital & vendor risk",
        description:
          "Assess digital assets and vendor-related risks to improve visibility into your organization's external risk exposure.",
        details:
          "Digital Risk Analyzer helps organizations assess digital and vendor-related risk, including domain security and externally visible assets. It provides information that can support proactive risk identification and security decision-making.",
        features: [
          "Vendor risk assessment",
          "Digital asset assessment",
          "Domain security assessment",
          "Risk identification",
          "External security visibility",
          "Risk monitoring",
        ],
      },
      {
        id: "network-configuration-manager",
        name: "Network Configuration Manager",
        category: "Network configuration management",
        description:
          "Manage network configurations, configuration changes, backups, compliance, and device policies.",
        details:
          "Network Configuration Manager helps administrators manage configurations across network devices, track configuration changes, maintain backups, compare configurations, and support compliance requirements.",
        features: [
          "Network configuration management",
          "Configuration backup",
          "Change tracking",
          "Configuration comparison",
          "Compliance management",
          "Configuration auditing",
          "Policy management",
          "Automated configuration tasks",
        ],
      },
      {
        id: "firewall-analyzer",
        name: "Firewall Analyzer",
        category: "Firewall management",
        description:
          "Analyze firewall rules, configurations, logs, traffic, and security policies across your network.",
        details:
          "Firewall Analyzer provides centralized visibility into firewall activity and configurations. It helps administrators analyze firewall rules and logs, identify policy issues, monitor traffic, and support firewall compliance.",
        features: [
          "Firewall log analysis",
          "Firewall rule analysis",
          "Firewall configuration analysis",
          "Security policy monitoring",
          "Compliance reporting",
          "Traffic analysis",
          "VPN monitoring",
          "Rule optimization",
        ],
      },
      {
        id: "statusiq",
        name: "Site24x7 StatusIQ",
        category: "Status & incident communication",
        description:
          "Create public status pages to communicate service availability and incidents in real time.",
        details:
          "Site24x7 StatusIQ provides status pages that organizations can use to communicate service health, outages, maintenance, and incident updates to users and customers.",
        features: [
          "Public status pages",
          "Service availability communication",
          "Incident updates",
          "Maintenance announcements",
          "Component status monitoring",
          "Incident communication",
        ],
      },
      {
        id: "oputils",
        name: "OpUtils",
        category: "IP address & switch-port management",
        description:
          "Manage IP addresses, subnets, switch ports, and network resources from a centralized platform.",
        details:
          "OpUtils provides tools for IP address and switch-port management along with network utilities that help administrators identify devices, monitor availability, troubleshoot connectivity, and maintain network visibility.",
        features: [
          "IP address management",
          "Subnet management",
          "Switch-port management",
          "Network discovery",
          "Rogue device detection",
          "Port availability monitoring",
          "Network troubleshooting utilities",
        ],
      },
      {
        id: "alarmsone",
        name: "AlarmsOne",
        category: "IT alert management",
        description:
          "Centralize alerts from different IT monitoring systems and manage them from a unified interface.",
        details:
          "AlarmsOne consolidates alerts from multiple IT monitoring tools so operations teams can manage notifications, reduce alert fragmentation, and coordinate incident response from a centralized platform.",
        features: [
          "Centralized alert management",
          "Multi-tool alert aggregation",
          "Alert correlation",
          "Notification management",
          "Alert escalation",
          "Incident visibility",
        ],
      },
      {
        id: "cloudspend",
        name: "CloudSpend",
        category: "Cloud cost observability",
        description:
          "Monitor, analyze, and manage cloud spending across your cloud environment.",
        details:
          "CloudSpend provides visibility into cloud costs and usage, helping organizations understand spending patterns, allocate costs, identify opportunities for optimization, and improve financial control over cloud resources.",
        features: [
          "Cloud cost monitoring",
          "Cost analysis",
          "Cloud usage visibility",
          "Cost allocation",
          "Budget monitoring",
          "Spending optimization",
          "Cloud financial reporting",
        ],
      },
      {
        id: "clouddns",
        name: "CloudDNS",
        category: "DNS management",
        description:
          "Manage DNS records, domains, and DNS infrastructure through a centralized cloud-based service.",
        details:
          "CloudDNS provides centralized DNS management capabilities for organizations that need to manage domains and DNS records while maintaining reliable name resolution and administrative control.",
        features: [
          "DNS management",
          "Domain management",
          "DNS record management",
          "Centralized administration",
          "DNS visibility",
          "DNS infrastructure management",
        ],
      },
      {
        id: "ddi-central",
        name: "DDI Central",
        category: "DNS, DHCP & IPAM",
        description:
          "Bring DNS, DHCP, and IP address management together through a unified network infrastructure platform.",
        details:
          "DDI Central combines DNS, DHCP, and IP address management to provide centralized visibility and administration of core network addressing services.",
        features: [
          "DNS management",
          "DHCP management",
          "IP address management",
          "Network discovery",
          "Address-space visibility",
          "Centralized administration",
          "IP utilization tracking",
        ],
      },
    ],
  },

  "security-information-and-event-management": {
    title: "Security Information & Event Management",
    description:
      "Detect threats, investigate security events, protect sensitive data, and strengthen compliance with centralized security monitoring and analytics.",

    products: [
      {
        id: "log360",
        name: "Log360",
        category: "SIEM & security analytics",
        description:
          "Unified SIEM for threat detection, investigation, response, compliance, and security analytics across on-premises, cloud, and hybrid environments.",
        details:
          "Log360 brings security telemetry, threat detection, user and entity behavior analytics, incident response, compliance management, DLP, and CASB capabilities together in a unified security platform. It helps security teams collect and analyze events, identify suspicious activity, investigate incidents, and coordinate response.",
        features: [
          "Security information and event management",
          "Real-time threat detection",
          "Security analytics",
          "User and entity behavior analytics",
          "Threat investigation",
          "Security orchestration and response",
          "Integrated data loss prevention",
          "CASB capabilities",
          "Compliance management",
          "AI-assisted security investigation",
        ],
      },
      {
        id: "eventlog-analyzer",
        name: "EventLog Analyzer",
        category: "Log management & compliance",
        description:
          "Collect, analyze, monitor, and report on logs from servers, applications, network devices, and security systems.",
        details:
          "EventLog Analyzer provides centralized log collection and analysis for distributed IT environments. It helps organizations monitor security events, investigate activity, generate reports, and support IT compliance requirements.",
        features: [
          "Centralized log management",
          "Syslog management",
          "Windows event log monitoring",
          "Application log monitoring",
          "Network device log analysis",
          "Security event monitoring",
          "Compliance reporting",
          "Log search and investigation",
        ],
      },
      {
        id: "sharepoint-manager-plus",
        name: "SharePoint Manager Plus",
        category: "SharePoint auditing & reporting",
        description:
          "Monitor, audit, and report on SharePoint activity, configuration, permissions, and usage.",
        details:
          "SharePoint Manager Plus provides reporting and auditing capabilities for SharePoint environments, helping administrators gain visibility into user activity, permissions, configuration, and operational changes.",
        features: [
          "SharePoint auditing",
          "User activity reporting",
          "Permission reporting",
          "Configuration reporting",
          "Usage analytics",
          "Change auditing",
          "Scheduled reports",
          "Compliance visibility",
        ],
      },
      {
        id: "m365-security-plus",
        name: "M365 Security Plus",
        category: "Microsoft 365 security",
        description:
          "Monitor, audit, and secure Microsoft 365 environments with centralized security and compliance visibility.",
        details:
          "M365 Security Plus provides security monitoring, auditing, and reporting capabilities for Microsoft 365 environments, helping administrators track user activity, security events, configuration changes, and compliance-related information.",
        features: [
          "Microsoft 365 auditing",
          "Security monitoring",
          "User activity tracking",
          "Microsoft 365 reporting",
          "Threat visibility",
          "Configuration auditing",
          "Compliance reporting",
          "Security investigation",
        ],
      },
      {
        id: "cloud-security-plus",
        name: "Cloud Security Plus",
        category: "Cloud security monitoring",
        description:
          "Monitor and analyze security events and activity across cloud environments.",
        details:
          "Cloud Security Plus provides security monitoring and analytics for cloud environments, helping organizations collect relevant security data, investigate activity, and maintain visibility into cloud infrastructure.",
        features: [
          "Cloud security monitoring",
          "Cloud log management",
          "Security event analysis",
          "Threat visibility",
          "Cloud activity monitoring",
          "Security reporting",
          "Compliance support",
        ],
      },
      {
        id: "datasecurity-plus",
        name: "DataSecurity Plus",
        category: "Data security & auditing",
        description:
          "Audit file activity, discover sensitive data, assess data risks, and help prevent data leaks.",
        details:
          "DataSecurity Plus provides file auditing, data discovery, file analysis, and data risk assessment capabilities. It helps organizations understand where sensitive information resides, monitor access activity, and identify potential data exposure risks.",
        features: [
          "File server auditing",
          "Sensitive data discovery",
          "Data risk assessment",
          "File activity monitoring",
          "Data access auditing",
          "File integrity monitoring",
          "Data leak prevention",
          "Storage analysis",
        ],
      },
      {
        id: "fileanalysis",
        name: "FileAnalysis",
        category: "File security & storage analysis",
        description:
          "Analyze file storage, identify sensitive or stale data, and improve visibility into file-server environments.",
        details:
          "FileAnalysis helps organizations understand their file-server storage environment by analyzing file age, size, ownership, access patterns, and storage usage. It can help teams identify unnecessary or potentially risky data and improve storage management.",
        features: [
          "File storage analysis",
          "File age analysis",
          "File size analysis",
          "Inactive data identification",
          "File ownership visibility",
          "Storage utilization analysis",
          "File-server reporting",
        ],
      },
    ],
  },

  "advanced-it-analytics": {
    title: "Advanced IT Analytics",
    description:
      "Visualize IT data, connect information from across your environment, and turn operational data into actionable insights.",

    products: [
      {
        id: "analytics-plus",
        name: "Analytics Plus",
        category: "IT analytics",
        description:
          "AI-powered unified analytics platform for bringing together IT data and creating actionable insights.",
        details:
          "Analytics Plus helps organizations connect data from multiple IT applications and databases, visualize operational information, and understand relationships between different areas of IT.",
        features: [
          "Unified IT analytics",
          "Data visualization",
          "Interactive dashboards",
          "IT data correlation",
          "Custom reports",
          "Trend analysis",
          "AI-powered insights",
        ],
      },
      {
        id: "cloudspend",
        name: "CloudSpend",
        category: "Cloud cost management",
        description:
          "Analyze cloud spending, understand cost drivers, and identify opportunities to optimize cloud investments.",
        details:
          "CloudSpend provides visibility into cloud spending and usage, helping teams understand cost-accruing services, attribute spending, manage budgets, and identify optimization opportunities.",
        features: [
          "Cloud cost visibility",
          "Cost analysis",
          "Budget management",
          "Cost attribution",
          "Cloud spend optimization",
          "Usage analysis",
          "Financial reporting",
        ],
      },
      {
        id: "saas-manager-plus",
        name: "SaaS Manager Plus",
        category: "SaaS management",
        description:
          "Discover, track, and manage SaaS subscriptions, users, licenses, vendors, and costs.",
        details:
          "SaaS Manager Plus provides visibility into an organization's SaaS environment and helps teams manage subscriptions, optimize costs, track vendors, and improve license and user management.",
        features: [
          "SaaS discovery",
          "Subscription management",
          "License management",
          "User management",
          "SaaS cost optimization",
          "Vendor tracking",
          "Application usage visibility",
        ],
      },
    ],
  },

  "low-code-app-development": {
    title: "Low-code App Development",
    description:
      "Build powerful custom applications, automate workflows, and solve unique business requirements with low-code development.",

    products: [
      {
        id: "appcreator",
        name: "AppCreator",
        category: "Low-code application development",
        description:
          "Advanced low-code platform for building custom applications and automating business workflows.",
        details:
          "AppCreator enables organizations to build custom applications rapidly, automate workflows, work with business data, and create solutions tailored to their operational requirements.",
        features: [
          "Low-code application development",
          "Custom business applications",
          "Workflow automation",
          "Form builder",
          "Database management",
          "Business process automation",
          "Dashboards and reports",
          "Application integration",
        ],
      },
    ],
  },

  "cloud-solutions-for-enterprise-it": {
    title: "Cloud Solutions for Enterprise IT",
    description:
      "Monitor, manage, audit, and secure multi-cloud and hybrid IT environments with connected cloud-ready solutions.",

    products: [
      {
        id: "servicedesk-plus-cloud",
        name: "ServiceDesk Plus Cloud",
        category: "Cloud IT service management",
        description:
          "Cloud-based unified service management for IT and enterprise service operations.",
        details:
          "ServiceDesk Plus Cloud provides cloud-based service management with intelligent automation, standardized workflows, self-service, and IT service delivery capabilities.",
        features: [
          "IT service management",
          "Incident management",
          "Service requests",
          "Workflow automation",
          "Self-service",
          "Asset management",
          "Enterprise service management",
        ],
      },
      {
        id: "identity360",
        name: "Identity360",
        category: "Cloud identity management",
        description:
          "Cloud-native identity platform for workforce identity and access management.",
        details:
          "Identity360 helps organizations consolidate identity silos, manage access entitlements, and strengthen identity-first security across cloud and enterprise applications.",
        features: [
          "Workforce IAM",
          "Identity management",
          "Access management",
          "Single sign-on",
          "Identity governance",
          "Access entitlements",
        ],
      },
      {
        id: "mobile-device-manager-plus",
        name: "Mobile Device Manager Plus",
        category: "Cloud mobile device management",
        description:
          "Manage, secure, and monitor enterprise mobile devices and applications from the cloud.",
        details:
          "Mobile Device Manager Plus enables organizations to enroll, configure, secure, monitor, and manage mobile devices and applications from a centralized cloud platform.",
        features: [
          "Mobile device management",
          "Device enrollment",
          "Application management",
          "Device security",
          "Configuration management",
          "Remote management",
        ],
      },
      {
        id: "digital-risk-analyzer",
        name: "Digital Risk Analyzer",
        category: "Digital risk management",
        description:
          "Assess external digital risks and identify vulnerabilities affecting internet-facing assets.",
        details:
          "Digital Risk Analyzer continuously assesses digital assets and helps organizations identify potential threats and weaknesses affecting their external security posture.",
        features: [
          "Digital risk assessment",
          "Domain monitoring",
          "External asset discovery",
          "Security posture assessment",
          "Vulnerability visibility",
        ],
      },
      {
        id: "site24x7-statusiq",
        name: "Site24x7 StatusIQ",
        category: "Status pages & incident communication",
        description:
          "Communicate service availability, incidents, maintenance, and operational status in real time.",
        details:
          "StatusIQ provides customizable status pages for communicating service health, outages, maintenance activities, and operational updates.",
        features: [
          "Status pages",
          "Incident communication",
          "Service availability",
          "Maintenance updates",
          "Subscriber notifications",
        ],
      },
      {
        id: "saas-manager-plus",
        name: "SaaS Manager Plus",
        category: "SaaS management",
        description:
          "Discover, track, and manage SaaS subscriptions, users, licenses, and spending.",
        details:
          "SaaS Manager Plus gives organizations visibility into their SaaS environment and helps optimize subscriptions, costs, vendors, licenses, and users.",
        features: [
          "SaaS discovery",
          "Subscription tracking",
          "License management",
          "Cost optimization",
          "Vendor management",
          "User management",
        ],
      },
      {
        id: "ransomware-protection-plus",
        name: "Ransomware Protection Plus",
        category: "Ransomware protection",
        description:
          "Detect and mitigate ransomware activity while helping organizations recover affected files.",
        details:
          "Ransomware Protection Plus provides real-time ransomware mitigation and file recovery capabilities designed to help maintain business continuity.",
        features: [
          "Ransomware detection",
          "Behavior-based protection",
          "Real-time mitigation",
          "Incident investigation",
          "File recovery",
          "Business continuity",
        ],
      },
      {
        id: "vulnerability-manager-plus",
        name: "Vulnerability Manager Plus",
        category: "Vulnerability management",
        description:
          "Identify, prioritize, and remediate vulnerabilities across enterprise environments.",
        details:
          "Vulnerability Manager Plus combines vulnerability assessment, risk prioritization, patching, and remediation capabilities.",
        features: [
          "Vulnerability assessment",
          "Risk prioritization",
          "Patch management",
          "Vulnerability remediation",
          "Security misconfiguration detection",
          "Compliance reporting",
        ],
      },
      {
        id: "endpoint-central",
        name: "Endpoint Central",
        category: "Unified endpoint management",
        description:
          "Manage and secure desktops, servers, mobile devices, and other endpoints from one console.",
        details:
          "Endpoint Central provides unified endpoint management and security capabilities for managing devices, applications, configurations, patches, and endpoint policies.",
        features: [
          "Endpoint management",
          "Patch management",
          "Software deployment",
          "Asset management",
          "Configuration management",
          "Endpoint security",
          "Remote management",
        ],
      },
      {
        id: "site24x7",
        name: "Site24x7",
        category: "Cloud monitoring",
        description:
          "Monitor websites, servers, applications, networks, cloud services, and digital experiences.",
        details:
          "Site24x7 provides cloud-based monitoring and observability across websites, applications, infrastructure, networks, and digital user experiences.",
        features: [
          "Website monitoring",
          "Application monitoring",
          "Server monitoring",
          "Network monitoring",
          "Cloud monitoring",
          "Digital experience monitoring",
        ],
      },
      {
        id: "patch-manager-plus",
        name: "Patch Manager Plus",
        category: "Cloud patch management",
        description:
          "Automate patch management across operating systems and third-party applications.",
        details:
          "Patch Manager Plus provides cloud-based patching capabilities for Windows computers, servers, and supported third-party applications.",
        features: [
          "Automated patching",
          "Multi-OS patch management",
          "Third-party patching",
          "Patch deployment",
          "Patch compliance",
          "Patch reporting",
        ],
      },
      {
        id: "alarmsone",
        name: "AlarmsOne",
        category: "Cloud alert management",
        description:
          "Centralize IT alerts from multiple monitoring tools and simplify incident management.",
        details:
          "AlarmsOne integrates alerts from IT management tools into a centralized console, helping teams reduce alert noise and respond to important incidents.",
        features: [
          "Alert aggregation",
          "Centralized alert management",
          "Alert routing",
          "Escalations",
          "Incident notifications",
          "Monitoring integrations",
        ],
      },
      {
        id: "cloudspend",
        name: "CloudSpend",
        category: "Cloud cost management",
        description:
          "Understand, manage, and optimize cloud spending across cloud environments.",
        details:
          "CloudSpend provides cloud cost management capabilities for understanding spending, budgets, usage, and optimization opportunities.",
        features: [
          "Cloud cost management",
          "Cost visibility",
          "Budget management",
          "Cost analysis",
          "Usage tracking",
          "Cloud optimization",
        ],
      },
      {
        id: "malware-protection-plus",
        name: "Malware Protection Plus",
        category: "Endpoint malware protection",
        description:
          "Protect endpoints against malware, ransomware, and other evolving threats.",
        details:
          "Malware Protection Plus provides next-generation antivirus and endpoint threat protection with AI-powered scanning and real-time behavioral detection.",
        features: [
          "Malware detection",
          "Real-time protection",
          "AI-powered scanning",
          "Behavior detection",
          "Ransomware protection",
          "Threat prevention",
        ],
      },
      {
        id: "key-manager-plus",
        name: "Key Manager Plus",
        category: "Certificate & key management",
        description:
          "Manage the lifecycle of SSL/TLS certificates and cryptographic keys.",
        details:
          "Key Manager Plus helps organizations discover, monitor, renew, deploy, and manage SSL/TLS certificates and SSH keys.",
        features: [
          "Certificate discovery",
          "Certificate monitoring",
          "Certificate renewal",
          "SSL/TLS management",
          "SSH key management",
          "Certificate reporting",
        ],
      },
      {
        id: "opmanager-nexus",
        name: "OpManager Nexus",
        category: "Cloud IT operations management",
        description:
          "Gain end-to-end visibility across hybrid infrastructure, networks, and applications.",
        details:
          "OpManager Nexus provides full-stack IT operations management and observability for hybrid infrastructure, networks, and applications.",
        features: [
          "Full-stack observability",
          "Network monitoring",
          "Infrastructure monitoring",
          "Application visibility",
          "Performance monitoring",
          "Root cause analysis",
        ],
      },
      {
        id: "log360-cloud",
        name: "Log360 Cloud",
        category: "Cloud SIEM",
        description:
          "Monitor cloud security events, detect threats, and support compliance from the cloud.",
        details:
          "Log360 Cloud provides cloud-based log management, security monitoring, threat detection, and compliance capabilities.",
        features: [
          "Cloud SIEM",
          "Log management",
          "Security monitoring",
          "Threat detection",
          "Security analytics",
          "Compliance reporting",
        ],
      },
      {
        id: "analytics-plus",
        name: "Analytics Plus",
        category: "Cloud IT analytics",
        description:
          "Analyze IT data and create unified dashboards for operational visibility.",
        details:
          "Analytics Plus brings together data from IT applications and databases to provide unified analytics, dashboards, reports, and actionable insights.",
        features: [
          "IT analytics",
          "Data visualization",
          "Dashboards",
          "Data correlation",
          "Custom reports",
          "AI-powered insights",
        ],
      },
      {
        id: "remote-access-plus",
        name: "Remote Access Plus",
        category: "Cloud remote access",
        description:
          "Remotely troubleshoot and support enterprise computers from anywhere.",
        details:
          "Remote Access Plus enables IT technicians to remotely access, troubleshoot, and support Windows, Mac, and Linux computers.",
        features: [
          "Remote desktop",
          "Remote troubleshooting",
          "Remote support",
          "System diagnostics",
          "File transfer",
          "Technician collaboration",
        ],
      },
      {
        id: "assetexplorer",
        name: "AssetExplorer",
        category: "Cloud IT asset management",
        description:
          "Discover, manage, and track IT assets throughout their lifecycle.",
        details:
          "AssetExplorer provides IT asset management with discovery, inventory, lifecycle tracking, and integrated CMDB capabilities.",
        features: [
          "IT asset discovery",
          "Asset inventory",
          "Asset lifecycle management",
          "Hardware management",
          "Software management",
          "CMDB",
        ],
      },
      {
        id: "clouddns",
        name: "CloudDNS",
        category: "Cloud DNS management",
        description:
          "Manage DNS infrastructure with traffic routing, failover, health checks, and analytics.",
        details:
          "CloudDNS provides centralized DNS management with traffic routing, failover monitoring, health checks, and DNS analytics.",
        features: [
          "DNS management",
          "Traffic routing",
          "Failover monitoring",
          "Health checks",
          "DNS analytics",
          "Domain management",
        ],
      },
      {
        id: "dex-manager-plus",
        name: "DEX Manager Plus",
        category: "Digital employee experience",
        description:
          "Monitor and improve digital employee experiences across devices and IT services.",
        details:
          "DEX Manager Plus helps IT teams monitor digital employee experience, identify performance issues, diagnose root causes, and improve user productivity.",
        features: [
          "Digital employee experience",
          "Experience monitoring",
          "Endpoint analytics",
          "Performance monitoring",
          "Root cause diagnosis",
          "Issue remediation",
        ],
      },
    ],
  },

  "it-management-for-msps": {
    title: "IT Management for MSPs",
    description:
      "Manage customer environments, endpoints, networks, services, security, and cloud operations with scalable MSP-focused solutions.",

    products: [
      {
        id: "msp-central",
        name: "MSP Central",
        category: "Unified MSP management",
        description:
          "Integrated platform for PSA, RMM, and cybersecurity designed for managed service providers.",
        details:
          "MSP Central brings together core MSP capabilities for managing customer operations, endpoints, network devices, servers, service operations, and cybersecurity.",
        features: [
          "PSA",
          "RMM",
          "Endpoint management",
          "Cybersecurity",
          "Customer management",
          "Service operations",
          "Multi-customer management",
        ],
      },
      {
        id: "rmm-central",
        name: "RMM Central",
        category: "MSP remote monitoring & management",
        description:
          "Monitor and manage client networks and endpoints from a centralized MSP platform.",
        details:
          "RMM Central helps MSPs discover, manage, monitor, and secure customer network devices and endpoints from a centralized platform.",
        features: [
          "Remote monitoring",
          "Network monitoring",
          "Endpoint management",
          "Device discovery",
          "Performance monitoring",
          "Alert management",
          "Multi-customer management",
        ],
      },
      {
        id: "servicedesk-plus-msp",
        name: "ServiceDesk Plus MSP",
        category: "MSP PSA & ITSM",
        description:
          "Enterprise-grade PSA and ITSM platform designed for managed service providers.",
        details:
          "ServiceDesk Plus MSP provides service desk, account management, asset management, remote controls, reporting, and service delivery capabilities for multiple customers.",
        features: [
          "IT service management",
          "PSA",
          "Account management",
          "Ticket management",
          "Asset management",
          "Remote controls",
          "Reporting",
          "Data segregation",
        ],
      },
      {
        id: "pam360",
        name: "PAM360",
        category: "MSP privileged access management",
        description:
          "Secure and centrally manage privileged access across customer environments.",
        details:
          "PAM360 provides privileged access management for MSPs with centralized control, policy-driven access, automation, and customer data segregation.",
        features: [
          "Privileged access management",
          "Access governance",
          "Password management",
          "Privileged sessions",
          "Policy-based access",
          "Customer data segregation",
          "Auditing",
        ],
      },
      {
        id: "password-manager-pro",
        name: "Password Manager Pro",
        category: "MSP password management",
        description:
          "Centralized multi-tenant password management for securing customer privileged accounts.",
        details:
          "Password Manager Pro helps MSPs securely manage client privileged credentials, control access, and monitor privileged account activity.",
        features: [
          "Password management",
          "Privileged credentials",
          "Secure vault",
          "Access control",
          "Credential sharing",
          "Password auditing",
          "Multi-tenant management",
        ],
      },
      {
        id: "endpoint-central-msp",
        name: "Endpoint Central MSP",
        category: "MSP endpoint management",
        description:
          "Manage and secure customer endpoints from a centralized MSP console.",
        details:
          "Endpoint Central MSP provides endpoint management and security capabilities for MSPs managing devices across multiple client organizations.",
        features: [
          "Endpoint management",
          "Patch management",
          "Software deployment",
          "Asset management",
          "Endpoint security",
          "Remote management",
          "Multi-customer management",
        ],
      },
      {
        id: "admanager-plus-msp",
        name: "ADManager Plus MSP",
        category: "MSP identity management",
        description:
          "Manage identities and access across Active Directory and Microsoft 365 customer environments.",
        details:
          "ADManager Plus MSP provides centralized identity and access management for MSPs managing Active Directory, Microsoft 365, Exchange, Google Workspace, and related environments.",
        features: [
          "Active Directory management",
          "Microsoft 365 management",
          "User provisioning",
          "Access governance",
          "Role-based access",
          "Identity reporting",
          "Multi-customer management",
        ],
      },
      {
        id: "cloudspend-msp",
        name: "CloudSpend MSP",
        category: "MSP cloud cost management",
        description:
          "Manage cloud costs across multiple customer environments with multi-tenant visibility.",
        details:
          "CloudSpend MSP provides multi-tenant cloud cost management for MSPs with centralized visibility, budgeting, governance, and optimization capabilities.",
        features: [
          "Multi-tenant cloud cost management",
          "Cost visibility",
          "Cloud governance",
          "Budget management",
          "Cost optimization",
          "AI-driven insights",
          "Customer-level reporting",
        ],
      },
      {
        id: "site24x7-msp",
        name: "Site24x7 MSP",
        category: "MSP cloud monitoring",
        description:
          "Monitor customer websites, applications, networks, servers, and digital infrastructure remotely.",
        details:
          "Site24x7 MSP provides cloud monitoring capabilities for managed service providers covering customer applications, networks, infrastructure, and end-user environments.",
        features: [
          "Website monitoring",
          "Application monitoring",
          "Network monitoring",
          "Server monitoring",
          "Cloud monitoring",
          "End-user monitoring",
          "Multi-customer monitoring",
        ],
      },
      {
        id: "mobile-device-manager-plus-msp",
        name: "Mobile Device Manager Plus MSP",
        category: "MSP mobile device management",
        description:
          "Manage and secure mobile devices across multiple customer organizations.",
        details:
          "Mobile Device Manager Plus MSP enables service providers to manage customer mobile devices from enrollment through configuration, security, and retirement.",
        features: [
          "Mobile device management",
          "Device enrollment",
          "Application management",
          "Security policies",
          "Remote management",
          "Multi-customer management",
        ],
      },
      {
        id: "opmanager-msp",
        name: "OpManager MSP",
        category: "MSP network monitoring",
        description:
          "Monitor the performance, health, and availability of customer networks.",
        details:
          "OpManager MSP provides multi-tenant network monitoring for managed service providers, with support for monitoring diverse customer network environments.",
        features: [
          "Network monitoring",
          "Performance monitoring",
          "Availability monitoring",
          "Multi-tenant monitoring",
          "Alert management",
          "Network device monitoring",
          "Customer-specific monitoring",
        ],
      },
      {
        id: "log360-mssp",
        name: "Log360 MSSP",
        category: "Managed SIEM",
        description:
          "Provide centralized security monitoring, threat detection, and compliance management for multiple customers.",
        details:
          "Log360 MSSP provides managed SIEM capabilities for MSSPs, allowing security providers to centralize log management, threat analysis, compliance management, threat detection, and incident response across customers.",
        features: [
          "Managed SIEM",
          "Centralized log management",
          "Threat detection",
          "Security analytics",
          "Compliance management",
          "Incident response",
          "Multi-customer monitoring",
        ],
      },
    ],
  },
};

export default function SolutionProductsPage() {
  const params = useParams();

  const slug =
    typeof params.slug === "string"
      ? params.slug
      : Array.isArray(params.slug)
        ? params.slug[0]
        : "";

  const solution = solutionData[slug];

  if (!solution) {
    return (
      <>
        <Navbar />

        <main className={styles.notFound}>
          <div>
            <span className={styles.eyebrow}>
              SOLUTION
            </span>

            <h1>Solution not found</h1>

            <p>
              The solution you are looking for could not
              be found.
            </p>

            <Link
              href="/solutions"
              className={styles.backButton}
            >
              ← Back to Solutions
            </Link>
          </div>
        </main>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <SolutionProductsContent
        solution={solution}
      />

      <Footer />
    </>
  );
}

function SolutionProductsContent({
  solution,
}: {
  solution: Solution;
}) {
  const [selectedProductId, setSelectedProductId] =
    useState(solution.products[0]?.id ?? "");

  const [showRequestForm, setShowRequestForm] =
    useState(false);

  const [requestStatus, setRequestStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  /*
   * Country defaults to US.
   */
  const [countryCode, setCountryCode] =
    useState<Country>("US");

  /*
   * Form values.
   */
  const [formValues, setFormValues] = useState({
    name: "",
    email: "",
    phone: "",
  });

  /*
   * Validation messages.
   */
  const [emailError, setEmailError] = useState("");
  const [phoneError, setPhoneError] = useState("");

  const selectedProduct =
    solution.products.find(
      (product) =>
        product.id === selectedProductId
    ) ?? solution.products[0];

  if (!selectedProduct) {
    return (
      <main className={styles.notFound}>
        <div>
          <h1>No products available</h1>

          <Link
            href="/solutions"
            className={styles.backButton}
          >
            ← Back to Solutions
          </Link>
        </div>
      </main>
    );
  }

  /*
   * EMAIL VALIDATION
   */
  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(
      email.trim()
    );
  };

  /*
   * PHONE VALIDATION
   *
   * Uses the actual numbering rules for
   * the selected country.
   */
  const validatePhone = (
    phone: string,
    country: Country
  ) => {
    if (!phone.trim()) {
      return false;
    }

    try {
      return isValidPhoneNumber(
        phone,
        country
      );
    } catch {
      return false;
    }
  };

  /*
   * PRODUCT CHANGE
   */
  const handleProductChange = (
    productId: string
  ) => {
    setSelectedProductId(productId);

    /*
     * Close request form when changing product.
     */
    setShowRequestForm(false);
    setRequestStatus("idle");

    /*
     * Reset form.
     */
    setFormValues({
      name: "",
      email: "",
      phone: "",
    });

    setEmailError("");
    setPhoneError("");
    setCountryCode("US");
  };

  /*
   * OPEN REQUEST FORM
   */
  const handleRequestCall = () => {
    setRequestStatus("idle");

    /*
     * Start with clean form.
     */
    setFormValues({
      name: "",
      email: "",
      phone: "",
    });

    setEmailError("");
    setPhoneError("");
    setCountryCode("US");

    setShowRequestForm(true);
  };

  /*
   * CLOSE REQUEST FORM
   */
  const handleCloseRequest = () => {
    setShowRequestForm(false);
    setRequestStatus("idle");

    setFormValues({
      name: "",
      email: "",
      phone: "",
    });

    setEmailError("");
    setPhoneError("");
    setCountryCode("US");
  };

  /*
   * EMAIL CHANGE
   */
  const handleEmailChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = event.target.value;

    setFormValues((prev) => ({
      ...prev,
      email: value,
    }));

    if (!value.trim()) {
      setEmailError("");
      return;
    }

    if (!validateEmail(value)) {
      setEmailError(
        "Please enter a valid email address."
      );
    } else {
      setEmailError("");
    }
  };

  /*
   * PHONE CHANGE
   */
  const handlePhoneChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    /*
     * Allow only digits.
     */
    const value =
      event.target.value.replace(/\D/g, "");

    setFormValues((prev) => ({
      ...prev,
      phone: value,
    }));

    if (!value) {
      setPhoneError("");
      return;
    }

    if (
      !validatePhone(
        value,
        countryCode
      )
    ) {
      setPhoneError(
        `Please enter a valid ${getCountryName(
          countryCode
        )} phone number.`
      );
    } else {
      setPhoneError("");
    }
  };

  /*
   * COUNTRY CHANGE
   */
  const handleCountryChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const newCountry =
      event.target.value as Country;

    setCountryCode(newCountry);

    /*
     * Reset phone when country changes because
     * the numbering rules are now different.
     */
    setFormValues((prev) => ({
      ...prev,
      phone: "",
    }));

    setPhoneError("");
  };

  /*
   * FORM VALIDITY
   *
   * Button stays disabled until all required
   * fields are valid.
   */
  const isFormValid =
    formValues.name.trim().length > 0 &&
    validateEmail(formValues.email) &&
    validatePhone(
      formValues.phone,
      countryCode
    );

  /*
   * SUBMIT REQUEST
   */
  const handleSubmitRequest = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    /*
     * Prevent invalid submission.
     */
    if (!isFormValid) {
      setRequestStatus("error");
      return;
    }

    setRequestStatus("submitting");

    const name =
      formValues.name.trim();

    const email =
      formValues.email.trim();

    const phone =
      formValues.phone.trim();

    /*
     * Final email validation.
     */
    if (!validateEmail(email)) {
      setEmailError(
        "Please enter a valid email address."
      );

      setRequestStatus("error");
      return;
    }

    /*
     * Final phone validation.
     */
    if (
      !validatePhone(
        phone,
        countryCode
      )
    ) {
      setPhoneError(
        `Please enter a valid ${getCountryName(
          countryCode
        )} phone number.`
      );

      setRequestStatus("error");
      return;
    }

    /*
     * Convert phone number to E.164 format.
     *
     * Example:
     *
     * 4155552671
     *
     * becomes:
     *
     * +14155552671
     */
    const phoneNumber =
      parsePhoneNumberFromString(
        phone,
        countryCode
      );

    if (
      !phoneNumber ||
      !phoneNumber.isValid()
    ) {
      setPhoneError(
        `Please enter a valid ${getCountryName(
          countryCode
        )} phone number.`
      );

      setRequestStatus("error");
      return;
    }

    try {
      await emailjs.send(
        process.env
          .NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env
          .NEXT_PUBLIC_EMAILJS_REQUESTPRODUCTCALL_TEMPLATE_ID!,
        {
          request_type:
            "Request a Call",

          product:
            selectedProduct.name,

          name,

          email,

          /*
           * International E.164 number.
           */
          phone:
            phoneNumber.number,

          /*
           * Extra country information
           * available in EmailJS template.
           */
          country:
            getCountryName(
              countryCode
            ),

          country_code:
            `+${getCountryCallingCode(
              countryCode
            )}`,
        },
        {
          publicKey:
            process.env
              .NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
        }
      );

      setRequestStatus("success");

      setTimeout(() => {
        setShowRequestForm(false);
        setRequestStatus("idle");

        setFormValues({
          name: "",
          email: "",
          phone: "",
        });

        setEmailError("");
        setPhoneError("");
        setCountryCode("US");
      }, 2500);
    } catch (error) {
      console.error(
        "Request a Call submission failed:",
        error
      );

      setRequestStatus("error");
    }
  };

  return (
    <main className={styles.page}>
      {/* HEADER */}
      <section className={styles.header}>
        <div className={styles.headerInner}>
          <Link
            href="/solutions"
            className={styles.backButton}
          >
            ← Back to Solutions
          </Link>

          <span className={styles.eyebrow}>
            SOLUTIONS
          </span>

          <h1>{solution.title}</h1>

          <p>
            {solution.description}
          </p>
        </div>
      </section>

      {/* PRODUCTS */}
      <section
        className={
          styles.productsSection
        }
      >
        <div
          className={
            styles.productsLayout
          }
        >
          {/* LEFT PRODUCT LIST */}
          <aside
            className={
              styles.productSidebar
            }
          >
            <div
              className={
                styles.sidebarHeader
              }
            >
              <span
                className={
                  styles.sidebarLabel
                }
              >
                PRODUCTS
              </span>

              <h2>
                Explore products
              </h2>
            </div>

            <div
              className={
                styles.productList
              }
            >
              {solution.products.map(
                (product) => {
                  const isActive =
                    product.id ===
                    selectedProduct.id;

                  return (
                    <button
                      key={product.id}
                      type="button"
                      className={`${styles.productItem} ${
                        isActive
                          ? styles.active
                          : ""
                      }`}
                      onClick={() =>
                        handleProductChange(
                          product.id
                        )
                      }
                    >
                      <span
                        className={
                          styles.productItemText
                        }
                      >
                        <span
                          className={
                            styles.productName
                          }
                        >
                          {product.name}
                        </span>

                        <span
                          className={
                            styles.productCategory
                          }
                        >
                          {
                            product.category
                          }
                        </span>
                      </span>

                      <span
                        className={
                          styles.productArrow
                        }
                      >
                        →
                      </span>
                    </button>
                  );
                }
              )}
            </div>
          </aside>

          {/* RIGHT PRODUCT DETAILS */}
          <div
            className={
              styles.productDetails
            }
            key={selectedProduct.id}
          >
            {/* PRODUCT CONTENT */}
            <div
              className={`${styles.productDetailsContent} ${
                showRequestForm
                  ? styles.productDetailsBlurred
                  : ""
              }`}
            >
              <span
                className={
                  styles.categoryBadge
                }
              >
                {
                  selectedProduct.category
                }
              </span>

              <h2>
                {selectedProduct.name}
              </h2>

              <p
                className={
                  styles.productDescription
                }
              >
                {
                  selectedProduct.description
                }
              </p>

              <div
                className={
                  styles.divider
                }
              />

              <p
                className={
                  styles.productDetailsText
                }
              >
                {
                  selectedProduct.details
                }
              </p>

              <div
                className={
                  styles.capabilities
                }
              >
                <span
                  className={
                    styles.capabilitiesLabel
                  }
                >
                  KEY CAPABILITIES
                </span>

                <div
                  className={
                    styles.featureGrid
                  }
                >
                  {selectedProduct.features.map(
                    (feature) => (
                      <div
                        key={feature}
                        className={
                          styles.feature
                        }
                      >
                        <span
                          className={
                            styles.check
                          }
                        >
                          ✓
                        </span>

                        <span>
                          {feature}
                        </span>
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* CTA */}
              <div
                className={
                  styles.callout
                }
              >
                <div
                  className={
                    styles.calloutContent
                  }
                >
                  <span
                    className={
                      styles.calloutLabel
                    }
                  >
                    NEED HELP?
                  </span>

                  <h3>
                    Talk to our team about
                    this product.
                  </h3>

                  <p>
                    Get help with product
                    selection, deployment,
                    licensing, and
                    implementation.
                  </p>
                </div>

                <button
                  type="button"
                  className={
                    styles.callButton
                  }
                  onClick={
                    handleRequestCall
                  }
                >
                  Request a call
                  <span>↗</span>
                </button>
              </div>
            </div>

            {/* REQUEST FORM OVERLAY */}
            {showRequestForm && (
              <div
                className={
                  styles.requestOverlay
                }
              >
                {requestStatus ===
                "success" ? (
                  /* SUCCESS STATE */
                  <div
                    className={
                      styles.successState
                    }
                  >
                    <div
                      className={
                        styles.successIcon
                      }
                    >
                      ✓
                    </div>

                    <h2>
                      Thanks!
                    </h2>

                    <p>
                      We'll connect with
                      you shortly.
                    </p>
                  </div>
                ) : (
                  /* FORM */
                  <form
                    className={
                      styles.requestForm
                    }
                    onSubmit={
                      handleSubmitRequest
                    }
                  >
                    <button
                      type="button"
                      className={
                        styles.formClose
                      }
                      onClick={
                        handleCloseRequest
                      }
                      aria-label="Close request form"
                    >
                      ×
                    </button>

                    <span
                      className={
                        styles.formLabel
                      }
                    >
                      REQUEST A CALL
                    </span>

                    <h2>
                      Need help with{" "}
                      <strong>
                        {
                          selectedProduct.name
                        }
                      </strong>
                      ?
                    </h2>

                    <p>
                      Share your details
                      and our team will
                      get in touch with
                      you shortly.
                    </p>

                    <div
                      className={
                        styles.formFields
                      }
                    >
                      {/* NAME */}
                      <input
                        type="text"
                        name="name"
                        placeholder="Your name"
                        autoComplete="name"
                        required
                        value={formValues.name}
                        onChange={(event) =>
                          setFormValues((prev) => ({
                            ...prev,
                            name: event.target.value,
                          }))
                        }
                      />

                      {/* EMAIL */}
                      <input
                        type="email"
                        name="email"
                        placeholder="Business email"
                        autoComplete="email"
                        required
                        value={formValues.email}
                        onChange={handleEmailChange}
                      />

                      {emailError && (
                        <p
                          className={
                            styles.formError
                          }
                        >
                          {emailError}
                        </p>
                      )}

                      {/* PHONE */}
                      <div
                        className={
                          styles.phoneRow
                        }
                      >
                        <select
                          className={
                            styles.countrySelect
                          }
                          value={countryCode}
                          onChange={
                            handleCountryChange
                          }
                          aria-label="Country"
                        >
                          {countries.map(
                            (country) => (
                              <option
                                key={country}
                                value={country}
                              >
                                {country} +
                                {getCountryCallingCode(
                                  country
                                )}
                              </option>
                            )
                          )}
                        </select>

                        <input
                          className={
                            styles.phoneInput
                          }
                          type="tel"
                          name="phone"
                          placeholder="Phone number"
                          autoComplete="tel"
                          required
                          value={formValues.phone}
                          onChange={
                            handlePhoneChange
                          }
                        />
                      </div>

                      {phoneError && (
                        <p
                          className={
                            styles.formError
                          }
                        >
                          {phoneError}
                        </p>
                      )}
                    </div>

                    {requestStatus ===
                      "error" &&
                      !emailError &&
                      !phoneError && (
                        <p
                          className={
                            styles.formError
                          }
                        >
                          Something went
                          wrong. Please try
                          again.
                        </p>
                      )}

                    {/* SUBMIT BUTTON */}
                    <button
                      type="submit"
                      className={
                        styles.formSubmit
                      }
                      disabled={
                        !isFormValid ||
                        requestStatus ===
                          "submitting"
                      }
                    >
                      {requestStatus ===
                      "submitting"
                        ? "Sending..."
                        : "Request a Call"}
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}