import React from "react";
import { MessageSquare, Workflow, Mic } from "lucide-react";

const Box = ({
  title,
  description,
  icon,
  bg,
}: {
  title: string;
  description: string;
  icon: JSX.Element;
  bg: string;
}) => (
  <div style={{ background: bg, padding: "1rem", borderRadius: "8px" }}>
    {icon}
    <h3>{title}</h3>
    <p>{description}</p>
  </div>
);

const Section = ({
  title,
  subtitle,
  children,
  tone,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  tone: "blue" | "green" | "white";
}) => (
  <section style={{ border: `2px solid ${tone}`, margin: "1rem 0", padding: "1rem" }}>
    <h2>{title}</h2>
    <h4>{subtitle}</h4>
    {children}
  </section>
);

const ZiyaSections: React.FC = () => (
  <div />
);

export default ZiyaSections;