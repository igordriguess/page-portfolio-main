import type { CSSProperties } from "react";
import type { IconName } from "./components/Icon";
import type { Dictionary } from "./i18n";

export const EMAIL = "igorvprodrigues@gmail.com";
export const WHATSAPP_NUMBER = "5516991584347";
export const LINKEDIN_URL = "https://www.linkedin.com/in/igordriguess";
export const GITHUB_URL = "https://github.com/igordriguess";

export type PageKey = "home" | "about" | "journey" | "projects" | "skills";

// Order defines the page numbers (01–05) and the 1–5 keyboard shortcuts
export const PAGES: { key: PageKey; path: string }[] = [
  { key: "home", path: "/" },
  { key: "about", path: "/sobre" },
  { key: "journey", path: "/trajetoria" },
  { key: "projects", path: "/projetos" },
  { key: "skills", path: "/habilidades" },
];

// Order matches t.journey.jobs (most recent first); months are 1-based
export const jobs = [
  { company: "CCM Soluções em Tecnologia", city: "Ribeirão Preto - SP", start: [2025, 3], end: null },
  { company: "Statum Tecnologia", city: "Ribeirão Preto - SP", start: [2024, 8], end: [2025, 3] },
  { company: "Senior Sistemas", city: "Blumenau - SC", start: [2021, 8], end: [2024, 7] },
  { company: "Pedra Agroindustrial", city: "Serrana - SP", start: [2021, 1], end: [2021, 8] },
  { company: "SMARAPD Informática", city: "Ribeirão Preto - SP", start: [2018, 2], end: [2021, 1] },
] as { company: string; city: string; start: [number, number]; end: [number, number] | null }[];

export const degree = { school: "Centro Universitário Moura Lacerda", period: "2017 — 2020" };

export const certifications = [
  { name: "OCI Enterprise AI Professional", issuer: "Oracle Cloud", year: "2026" },
  { name: "OCI Architect Professional", issuer: "Oracle Cloud", year: "2026" },
  { name: "OCI Migration Architect Professional", issuer: "Oracle Cloud", year: "2026" },
  { name: "Sophos Endpoint Engineer", issuer: "Sophos", year: "2026" },
  { name: "Sophos Firewall Engineer", issuer: "Sophos", year: "2026" },
  { name: "OCI Architect Associate", issuer: "Oracle Cloud", year: "2026" },
  { name: "Microsoft Azure Fundamentals", issuer: "Microsoft", year: "2025" },
  { name: "ITIL 4 Foundation", issuer: "PeopleCert", year: "2022" },
];

// Order matches t.skills.areas
export const stack: { icon: IconName; tags: string[] }[] = [
  { icon: "cloud", tags: ["OCI", "AWS", "Azure", "GCP"] },
  { icon: "layers", tags: ["Terraform", "Ansible", "Jenkins", "Kubernetes", "Podman"] },
  { icon: "code", tags: ["Python", "TypeScript", "Bash", "PowerShell", "Java"] },
  { icon: "shield", tags: ["Grafana", "Datadog", "Zabbix", "FortiGate", "Sophos"] },
  {
    icon: "sparkles",
    tags: ["LLMs", "RAG", "AI Agents", "MCP", "Tool Calling", "Embeddings", "Vector Search", "Prompt Engineering", "LLM Evals", "Claude", "OCI Generative AI"],
  },
];

// Order matches t.projects.items: the tools each project was built with
export const projectTools: string[][] = [
  ["OCI", "Terraform", "Kubernetes", "Oracle Database", "SQL Server", "Ansible"],
  ["Python", "React", "TypeScript", "FastAPI", "PostgreSQL", "MCP"],
  ["Python", "React", "TypeScript", "OCI", "WebSocket", "Zabbix", "Grafana", "Claude AI"],
];

export const CLOUD_COUNT = stack[0].tags.length;

export function monthIndex([year, month]: [number, number]) {
  return year * 12 + (month - 1);
}

export function nowMonth(): [number, number] {
  const now = new Date();
  return [now.getFullYear(), now.getMonth() + 1];
}

export function yearsOfExperience() {
  const first = jobs[jobs.length - 1].start;
  return Math.floor((monthIndex(nowMonth()) - monthIndex(first)) / 12);
}

export function whatsappUrl(t: Dictionary) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t.contact.whatsappMessage)}`;
}

export const pad = (value: number) => String(value).padStart(2, "0");

export const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;
