import {
  FaAirbnb,
  FaChartLine,
  FaHubspot,
  FaLinkedin,
  FaSalesforce,
  FaStripe,
  FaWordpress,
  FaWix,
  FaGoogle,
  FaRobot,
  FaCalendarAlt,
  FaTrello,
  FaBuilding,
  FaCodeBranch,
  FaDatabase,
  FaEnvelopeOpenText,
  FaNetworkWired,
  FaBolt
} from "react-icons/fa";
import { SiOpenai, SiZapier, SiMake, SiN8N, SiCalendly, SiGoogleanalytics } from "react-icons/si";
import type { IconType } from "react-icons";

export type TechItem = { name: string; icon?: IconType };

export const techGroups: { title: string; items: TechItem[] }[] = [
  {
    title: "CRM & Revenue Operations",
    items: [
      { name: "GoHighLevel", icon: FaNetworkWired },
      { name: "HubSpot", icon: FaHubspot },
      { name: "Salesforce", icon: FaSalesforce },
      { name: "HoneyBook", icon: FaEnvelopeOpenText }
    ]
  },
  {
    title: "Automation & AI",
    items: [
      { name: "Zapier", icon: SiZapier },
      { name: "Make", icon: SiMake },
      { name: "n8n", icon: SiN8N },
      { name: "OpenAI", icon: SiOpenai },
      { name: "Claude", icon: FaRobot }
    ]
  },
  {
    title: "Web & Digital Solutions",
    items: [
      { name: "WordPress", icon: FaWordpress },
      { name: "Wix", icon: FaWix },
      { name: "IDX Broker", icon: FaBuilding }
    ]
  },
  {
    title: "Property Management",
    items: [
      { name: "OwnerRez", icon: FaCalendarAlt },
      { name: "Airbnb", icon: FaAirbnb },
      { name: "VRBO", icon: FaBuilding },
      { name: "Buildium", icon: FaBuilding }
    ]
  },
  {
    title: "Data & Analytics",
    items: [
      { name: "Power BI", icon: FaChartLine },
      { name: "Google Analytics", icon: SiGoogleanalytics },
      { name: "Google Workspace", icon: FaGoogle }
    ]
  }
];

export const solutions = [
  {
    title: "Business Systems & Workflow Automation",
    description: "Map, automate, and optimize operational workflows so teams move faster with fewer handoffs.",
    icon: FaBolt
  },
  {
    title: "CRM & Revenue Operations",
    description: "Architect pipelines, lifecycle stages, automations, and visibility systems for revenue teams.",
    icon: FaHubspot
  },
  {
    title: "Web Design & Digital Solutions",
    description: "Build polished digital experiences that convert attention into qualified opportunities.",
    icon: FaWordpress
  },
  {
    title: "Property Management Systems",
    description: "Synchronize calendars, guests, maintenance, and bookings across modern property operations.",
    icon: FaAirbnb
  },
  {
    title: "AI-Powered Business Solutions",
    description: "Embed practical AI into intake, support, research, reporting, and back-office processes.",
    icon: SiOpenai
  },
  {
    title: "Data Reporting & Analytics",
    description: "Turn scattered business data into dashboards leaders can use to forecast and decide.",
    icon: FaChartLine
  }
];

export const metrics = [
  { value: 3, suffix: "+", label: "Years Experience" },
  { value: 6, suffix: "+", label: "Websites Designed" },
  { value: 15, suffix: "+", label: "Platforms Integrated" },
  { value: 40, suffix: "%+", label: "Process Efficiency Gains" }
];

export const projects = [
  {
    eyebrow: "PROJECT 01",
    title: "Website Design & CRM Integration",
    description: "A portfolio of conversion-focused web properties connected to CRM intake, segmentation, and follow-up journeys.",
    tech: ["The 5 Star Host", "Manifest & Connect", "Real Tasking", "Investin Real Estate", "Contento", "She Means Business"],
    variant: "websites"
  },
  {
    eyebrow: "PROJECT 02",
    title: "Workflow Automation System",
    description: "Lead-to-onboarding workflow that routes prospects through qualification, email, booking, and client activation.",
    tech: ["GoHighLevel", "Zapier", "HoneyBook", "Stripe"],
    variant: "workflow"
  },
  {
    eyebrow: "PROJECT 03",
    title: "IDX/MLS Real Estate Lead Engine",
    description: "A real estate lead engine with capture, segmentation, follow-ups, pipeline visibility, and reporting.",
    tech: ["IDX Broker", "WordPress", "HubSpot", "Google Analytics"],
    variant: "realestate"
  },
  {
    eyebrow: "PROJECT 04",
    title: "Property Management Operations Hub",
    description: "Operations command center for calendar sync, guest communication, maintenance tracking, and booking coordination.",
    tech: ["OwnerRez", "Airbnb", "VRBO", "Buildium", "Trello"],
    variant: "property"
  },
  {
    eyebrow: "PROJECT 05",
    title: "CRM & Revenue Operations Dashboard",
    description: "Enterprise analytics dashboard covering revenue trends, lead sources, pipeline stages, conversion, and forecasting.",
    tech: ["GoHighLevel", "HubSpot", "Salesforce", "Power BI"],
    variant: "analytics"
  },
  {
    eyebrow: "PROJECT 06",
    title: "Client Onboarding & Automation Portal",
    description: "A guided onboarding journey from inquiry to proposal, contract, payment, scheduling, and kickoff.",
    tech: ["HoneyBook", "Calendly", "Stripe", "Zapier"],
    variant: "portal"
  }
];

export const journey = ["Inquiry", "Proposal", "Contract", "Payment", "Scheduling", "Project Kickoff"];
export const workflow = ["Lead", "CRM", "Qualification", "Email", "Booking", "Onboarding"];

export const testimonials = [
  {
    quote: "Israel translated a messy operational stack into a clean system our team could actually run every day.",
    name: "Operations Director",
    role: "Real Estate Services"
  },
  {
    quote: "The dashboards changed how we manage leads, bookings, and client communication. Visibility improved immediately.",
    name: "Founder",
    role: "Digital Services Company"
  },
  {
    quote: "He brought structure, automation, and strategic thinking beyond implementation. The system now scales with us.",
    name: "Principal Consultant",
    role: "Business Advisory"
  }
];

export const contactLinks = {
  email: "mailto:israeljan.78@gmail.com",
  linkedin: "https://www.linkedin.com/",
  calendly: "https://calendly.com/"
};

export { FaLinkedin, SiCalendly, FaStripe, FaTrello, FaDatabase, FaCodeBranch };
