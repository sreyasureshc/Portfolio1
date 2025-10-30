import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import ProjectsSection from "@/components/ProjectsSection";
import PublicationsSection from "@/components/PublicationsSection";
import SkillsSection from "@/components/SkillsSection";
import EducationSection from "@/components/EducationSection";
import CertificationsSection from "@/components/CertificationsSection";
import ContactSection from "@/components/ContactSection";
import myhealthImage from "@assets/generated_images/MYHealth_project_thumbnail_7eec4cf2.png";
import salaryImage from "@assets/generated_images/Salary_prediction_app_thumbnail_9a086230.png";

export default function Portfolio() {
  const experiences = [
    {
      company: "BizViz Technologies Pvt Ltd",
      role: "Associate Data Scientist",
      location: "Bangalore, India",
      dateRange: "May 2025 – Present",
      isCurrent: true,
      achievements: [
        "ML model development: data preparation, feature engineering, model training, evaluation, and deployment.",
        "Building and evaluating LLM-based data agents with prompt engineering and RAG-style retrieval to improve factuality and reduce hallucinations.",
        "Collaborating cross-functionally to integrate models into product pipelines and dashboards, ensuring reproducibility and scalability."
      ]
    },
    {
      company: "BizViz Technologies Pvt Ltd",
      role: "Data Science Intern",
      location: "Bangalore, India",
      dateRange: "Jan 2025 – Apr 2025",
      isCurrent: false,
      achievements: [
        "Developed multi-agent orchestrator prototypes to automate enterprise workflows including SQL generation, visualization and ticket automation.",
        "Trained and validated predictive models (XGBoost, scikit-learn) and prepared reproducible notebooks and deployment artifacts.",
        "Performed prompt engineering experiments and documented mitigation techniques to reduce LLM hallucinations."
      ]
    }
  ];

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

  const publications = [
    {
      title: "Leveraging Agentic RAG to Reduce Hallucinations in Large Language Models",
      description: "Co-authored research on Agentic Retrieval-Augmented Generation (RAG) to mitigate hallucinations in LLMs; presented at the 5th International Conference on Data Science, Computation Security (2024).",
      venue: "5th Intl. Conf. on Data Science, Computation Security",
      date: "July 2025",
      doi: "10.1007/978-981-96-4883-2_4"
    }
  ];

  const skillCategories = [
    {
      category: "Languages & Core",
      skills: ["Python", "SQL", "Pandas", "NumPy"]
    },
    {
      category: "ML & AI",
      skills: ["scikit-learn", "TensorFlow", "PyTorch", "XGBoost", "Hugging Face", "LLMs", "RAG", "Prompt Engineering", "Agentic AI"]
    },
    {
      category: "Tools & Platforms",
      skills: ["Docker", "Kubernetes", "FastAPI", "MLflow", "Streamlit", "Tableau", "Vector DB", "MongoDB", "GridFS"]
    }
  ];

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

  const certifications = [
    "Python for Data Science, AI & Development",
    "Everyday Excel",
    "Artificial Intelligence Foundation Certification",
    "Accenture North America — Data Analytics & Visualization Job Simulation",
    "Introduction to Prompt Engineering for Generative AI"
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <HeroSection
        name="Sreya Suresh"
        title="Data Scientist | ML Engineer | AI Researcher"
        location="Bangalore, India"
        email="sreyasuresh73@gmail.com"
        linkedinUrl="https://linkedin.com/in/sreya-suresh02"
        githubUrl="https://github.com/sreyasureshc"
        portfolioUrl="https://sreyasureshc.github.io/Portfolio"
      />
      
      <AboutSection
        summary="I'm a Data Scientist specializing in building intelligent systems powered by Large Language Models and advanced machine learning. My expertise spans ML model development, LLM-based data agents, and RAG systems. I'm passionate about creating production-ready AI solutions that solve real-world problems, from healthcare applications to enterprise automation."
        yearsExperience="2+"
        projectsCount="10+"
        publicationsCount="1"
        certificationsCount="5+"
      />
      
      <ExperienceTimeline experiences={experiences} />
      
      <ProjectsSection projects={projects} />
      
      <PublicationsSection publications={publications} />
      
      <SkillsSection skillCategories={skillCategories} />
      
      <EducationSection education={education} />
      
      <CertificationsSection certifications={certifications} />
      
      <ContactSection
        email="sreyasuresh73@gmail.com"
        linkedinUrl="https://linkedin.com/in/sreya-suresh02"
        githubUrl="https://github.com/sreyasureshc"
      />
    </div>
  );
}
