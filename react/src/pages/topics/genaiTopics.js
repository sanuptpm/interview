// Sub-topics for the genai page, in the order of the interviewer's question list.
// The page shows them in exactly this order (inOrder), not grouped by level.
export default [
  {
    topic: 'Interview questions',
    questions: [
      "How will you upload a 1 GB PDF file to an S3 bucket?",
      "Explain your recent GenAI project (project description).",
      "Explain the data ingestion pipeline of your RAG project.",
      "How do you handle different data formats (PDF, Word, HTML, CSV, JSON, images)?",
      "Explain the chunking strategy you used in your project.",
      "Explain the orchestration of your GenAI project on AWS.",
      "How have you set up the data loader on AWS?",
      "Which embedding model did you use for your RAG pipeline, and how do you choose one?",
      "How do asynchronous functions work? How do you use asyncio in a GenAI app?",
      "How does your code get deployed?",
      "How do you protect the model from hallucinating or answering outside your domain?",
      "How does tool calling (function calling) work?",
    ],
  },
  {
    topic: 'Other questions',
    questions: [
      "Which Python packages do you use for PDF parsing and web crawling?",
      "What is MCP (Model Context Protocol)?",
      "How do you design a PostgreSQL schema for vector storage with pgvector?",
      "How do you containerize and deploy a GenAI app with Docker?",
    ],
  },
  {
    topic: 'GenAI, LLMs & evaluation',
    questions: [
      "How does Generative AI work?",
      "How do Large Language Models (LLMs) work?",
      "What is the bias-variance tradeoff?",
      "What evaluation methods do you use for ML models and LLM/RAG applications?",
      "How do you evaluate models with precision, recall and F1?",
    ],
  },
  {
    topic: 'RAG & retrieval concepts',
    questions: [
      "What is RAG, and how is it different from asking ChatGPT directly?",
      "What is the difference between lexical search and semantic search?",
      "Will BM25 retrieve semantically similar queries effectively?",
      "How do you improve fact retrieval in a RAG pipeline?",
      "How do you prevent hallucination in LLMs in general?",
    ],
  },
]
