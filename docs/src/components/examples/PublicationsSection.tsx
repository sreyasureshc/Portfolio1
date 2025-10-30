import PublicationsSection from "../PublicationsSection";

export default function PublicationsSectionExample() {
  const publications = [
    {
      title: "Leveraging Agentic RAG to Reduce Hallucinations in Large Language Models",
      description: "Co-authored research on Agentic Retrieval-Augmented Generation (RAG) to mitigate hallucinations in LLMs; presented at the 5th International Conference on Data Science, Computation Security (2024).",
      venue: "5th Intl. Conf. on Data Science, Computation Security",
      date: "July 2025",
      doi: "10.1007/978-981-96-4883-2_4"
    }
  ];

  return <PublicationsSection publications={publications} />;
}
