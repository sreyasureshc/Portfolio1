import SkillsSection from "../SkillsSection";

export default function SkillsSectionExample() {
  const skillCategories = [
    {
      category: "Languages & Core",
      skills: ["Python", "SQL", "Pandas", "NumPy"]
    },
    {
      category: "ML & AI",
      skills: ["scikit-learn", "TensorFlow", "PyTorch", "XGBoost", "Hugging Face", "LLMs", "RAG", "Prompt Engineering"]
    },
    {
      category: "Tools & Platforms",
      skills: ["Docker", "Kubernetes", "FastAPI", "MLflow", "Streamlit", "Tableau", "Vector DB", "MongoDB"]
    }
  ];

  return <SkillsSection skillCategories={skillCategories} />;
}
