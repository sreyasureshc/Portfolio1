import EducationSection from "../EducationSection";

export default function EducationSectionExample() {
  const education = [
    {
      degree: "Master of Science in Data Science",
      institution: "Christ (Deemed-to-be University)",
      location: "Bangalore, India",
      dateRange: "Jul 2023 – May 2025",
      gpa: "3.49 / 4.0"
    },
    {
      degree: "Bachelor of Mathematics",
      institution: "Fatima Mata National College",
      location: "Kollam, Kerala",
      dateRange: "Aug 2020 – Mar 2023",
      gpa: "9.4 / 10"
    }
  ];

  return <EducationSection education={education} />;
}
