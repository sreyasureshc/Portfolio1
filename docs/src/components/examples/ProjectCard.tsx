import ProjectCard from "../ProjectCard";
import myhealthImage from "@assets/generated_images/MYHealth_project_thumbnail_7eec4cf2.png";

export default function ProjectCardExample() {
  return (
    <div className="max-w-md">
      <ProjectCard
        title="MYHealth"
        description="A healthcare web application designed to digitize patient medical records for greater accessibility. Includes medical report summarization and article retrieval based on health queries."
        technologies={["Python", "Flask", "MongoDB", "GridFS", "GroqAPI", "LLMs"]}
        githubUrl="https://github.com/sreyasureshc"
        imageUrl={myhealthImage}
      />
    </div>
  );
}
