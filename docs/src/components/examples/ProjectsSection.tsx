import ProjectsSection from "../ProjectsSection";
import myhealthImage from "@assets/generated_images/MYHealth_project_thumbnail_7eec4cf2.png";
import salaryImage from "@assets/generated_images/Salary_prediction_app_thumbnail_9a086230.png";

export default function ProjectsSectionExample() {
  const projects = [
    {
      title: "MYHealth — Medical Record System",
      description: "A healthcare web application designed to digitize patient medical records for greater accessibility. Includes medical report summarization and article retrieval based on health queries.",
      technologies: ["Python", "Flask", "MongoDB", "GridFS", "GroqAPI", "LLMs"],
      githubUrl: "https://github.com/sreyasureshc",
      imageUrl: myhealthImage
    },
    {
      title: "Salary Prediction App",
      description: "An interactive salary prediction app using Streamlit, enabling users to forecast salaries and visualize trends based on various job-related factors.",
      technologies: ["Python", "Streamlit", "Linear Regression"],
      githubUrl: "https://github.com/sreyasureshc",
      imageUrl: salaryImage
    }
  ];

  return <ProjectsSection projects={projects} />;
}
