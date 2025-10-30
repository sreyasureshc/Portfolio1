import ExperienceTimeline from "../ExperienceTimeline";

export default function ExperienceTimelineExample() {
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

  return <ExperienceTimeline experiences={experiences} />;
}
