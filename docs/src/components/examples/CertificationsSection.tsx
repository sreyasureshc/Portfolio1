import CertificationsSection from "../CertificationsSection";

export default function CertificationsSectionExample() {
  const certifications = [
    "Python for Data Science, AI & Development",
    "Everyday Excel",
    "Artificial Intelligence Foundation Certification",
    "Accenture North America — Data Analytics & Visualization Job Simulation",
    "Introduction to Prompt Engineering for Generative AI"
  ];

  return <CertificationsSection certifications={certifications} />;
}
