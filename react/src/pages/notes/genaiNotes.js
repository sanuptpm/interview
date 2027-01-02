// Short notes for GenAI & RAG. Shown by pages/ShortNotes.jsx; the format is explained in components/Note.jsx.
// The sub-topics are the same as on the interview page (checked by scripts/topics/notes_check.mjs).
export const sections = [
  {
    topic: 'Interview questions',
    notes: [
      {
        title: 'Explain your project',
        trick: 'Tell it like a film: problem, people, plan, your part, the fight, the happy end with numbers.',
        a: 'Say it in this order: the problem, the users, the data, the pipeline, your own part, a hard problem, the result.\nKnow your numbers: how many documents, chunk size, embedding model, top k, answer time.',
        tip: 'Only tell what you really did. The next question is always "why did you choose that?"',
      },
      {
        title: 'Loading documents',
        trick: 'Text PDF = read. Scanned PDF = a photo, so OCR. Tables = pdfplumber. All become one shape: text + metadata.',
        table: 'Format | Tool\nPDF with text | PyMuPDF, pypdf\nPDF tables | pdfplumber\nScanned PDF | OCR: Textract, Tesseract\nWord | python-docx\nHTML | BeautifulSoup',
        a: 'Change every format to one common shape: text and metadata (file, page, date).\nA 1 GB file: use S3 multipart upload with a presigned URL, so the file does not go through your server.\nOn AWS: an S3 upload sends an event to SQS, and a worker in Lambda or ECS processes it.',
      },
      {
        title: 'Chunking',
        trick: 'Chunks = slices of bread: too thin has no taste, too thick does not fit. Overlap = the slices share a little.',
        table: 'Way | Idea\nFixed size | Every 500 tokens; simple\nRecursive | Cut at paragraphs, then sentences; good default\nBy structure | Cut at headings\nSemantic | Cut where the meaning changes',
        a: 'Overlap (about 10 to 20%) keeps a sentence that is at the border.\nSmall chunks are exact but have little context. Large chunks have more noise. Test with your own questions.',
      },
      {
        title: 'Tool calling',
        trick: 'The model is a manager: it says which tool to use. Your code is the worker who does it.',
        a: '1. You describe the tools: name, text, parameters.\n2. The model returns which tool and which arguments.\n3. Your code runs the tool.\n4. You send the result back, and the model writes the answer.\nThe model does not run anything itself. Check the arguments and the rights in your code.',
      },
      {
        title: 'Async and deployment',
        trick: 'gather = send all waiters at once. Semaphore = but only 10 at a time. Streaming = serve the starter early.',
        lang: 'dockerfile',
        code: `FROM python:3.13-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]`,
        a: 'LLM calls wait a lot, so use async: asyncio.gather runs many calls together. Use a semaphore for the rate limit.\nStream the answer, so the user sees the first words soon.\nFlow: push, tests, build the image, push to ECR, deploy to ECS. Keys are in Secrets Manager.\nWatch the cost, the time and the quality. Cache answers that are asked often.',
      },
      {
        title: 'Upload a 1 GB PDF to S3',
        trick: 'A big sofa goes in parts through the door. Presigned URL = a visitor pass straight to S3.',
        lang: 'python',
        code: `s3.upload_file("big.pdf", "my-bucket", "big.pdf",
    Config=TransferConfig(multipart_threshold=100_000_000, max_concurrency=5))`,
        a: '1. The browser asks your API for permission.\n2. The API starts a multipart upload and returns presigned URLs.\n3. The browser sends parts (for example 100 MB each) directly to S3, several at once.\n4. A failed part is sent again alone.\n5. The API completes the upload, and S3 joins the parts.\nOne PUT can send at most 5 GB, but AWS advises multipart from 100 MB.\nPresigned URLs are short permissions, so no AWS keys go to the browser.',
      },
      {
        title: 'Ingestion and orchestration on AWS',
        trick: '"Store, Queue, Work, Keep" = S3, SQS, Lambda or Fargate, vector database. Short job Lambda, long job Fargate.',
        table: 'Step | AWS service\nSave the files | S3\nStart the work | S3 event to SQS\nProcess | Lambda (short, up to 15 minutes) or ECS Fargate (long)\nMany steps with retries | Step Functions\nRead scans | Textract\nModel and embeddings | Amazon Bedrock\nVectors | RDS or Aurora with pgvector, OpenSearch\nLogs | CloudWatch',
        a: 'Failed messages go to a dead-letter queue.\nSave a hash of each file, so the same file is not processed twice.',
      },
      {
        title: 'Choose an embedding model',
        trick: 'Try shoes on your own feet: test with your own questions, not only with the public list.',
        table: 'Check | Why\nQuality on your own questions | Public ranking lists (MTEB) are only a start\nLanguages | Does it know your language?\nDimensions | More numbers need more space and time\nPrice and speed | You embed every chunk\nWhere it runs | Private data may need your own server',
        a: 'Say which model you used, which others you tested, and why you chose it.',
      },
      {
        title: 'Stay inside your domain',
        trick: 'A good librarian says "that is not in my library". Low score = "I do not know".',
        a: 'Say in the system prompt what the bot can answer.\nCheck the question first: is it about our topic?\nIf the best chunk has a low score, answer "I do not know".\nUse guardrails for input and output, and show sources.',
      },
      {
        title: 'CSV, JSON and images',
        trick: 'CSV row = make a sentence. Image = describe it. Table = keep the heading with it.',
        table: 'Format | What to do\nCSV, Excel | Make a sentence from each row, or use SQL\nJSON | Choose the fields that have a meaning\nImages | OCR, or a vision model that describes them\nPDF tables | Keep the table as Markdown with its heading',
      },
    ],
  },
  {
    topic: 'Other questions',
    notes: [
      {
        title: 'MCP and agents',
        trick: 'MCP = the USB plug for AI: one plug, many tools. Agent = think, act, look, repeat.',
        table: 'MCP part | What it gives\nTools | Actions\nResources | Data to read\nPrompts | Ready prompts',
        a: 'MCP (Model Context Protocol) is one standard way to connect AI apps to tools and data.\nAn MCP server offers them, and the AI app is the host with a client inside.\nAn agent is an LLM in a loop: think, use a tool, look at the result, go on.\nPrompt injection: text in a document tries to give orders. Treat documents as data and limit the tools.',
      },
      {
        title: 'Embeddings and pgvector',
        trick: 'Embedding = a place on a map of meaning. Near = similar. <=> is distance, so small is good.\nOne map for both: same model for documents and questions.',
        lang: 'sql',
        code: `CREATE EXTENSION vector;
CREATE TABLE chunks (
  id bigserial PRIMARY KEY,
  doc_id bigint, page int, content text,
  embedding vector(1536)
);
CREATE INDEX ON chunks USING hnsw (embedding vector_cosine_ops);

SELECT content FROM chunks ORDER BY embedding <=> $1 LIMIT 5;`,
        a: '<=> is the cosine distance: smaller is more similar.\nUse the same embedding model for documents and questions. A new model means making all vectors again.\nHNSW is fast and exact enough. IVFFlat is quicker to build.',
      },
      {
        title: 'Packages for PDF and web pages',
        trick: 'plumber = tables in PDF. Soup = HTML. Playwright = plays the browser, for JavaScript pages.',
        table: 'Package | Use\nPyMuPDF | Fast text from PDF\npypdf | Simple, pure Python\npdfplumber | Tables\nunstructured | Many formats in one tool\nBeautifulSoup | Read HTML\nScrapy | Crawl many pages\nPlaywright | Pages that need JavaScript',
        a: 'Respect robots.txt, the terms of the site and a low speed.',
      },
      {
        title: 'GenAI app with Docker',
        trick: 'Keys never go in the image: a photo of your house should not show your key.',
        a: 'Keep the image small: slim base, multi-stage, no model files inside when you call an API.\nKeys come from the environment or Secrets Manager, never from the image.\nServices: API, worker for ingestion, PostgreSQL with pgvector, Redis.\nAdd a health check, run as a non-root user, and use streaming with a longer timeout at the load balancer.',
      },
    ],
  },
  {
    topic: 'GenAI, LLMs & evaluation',
    notes: [
      {
        title: 'How does an LLM work?',
        trick: 'An LLM = the next-word game on your phone, but very big. Attention = which words look at each other.',
        a: 'Generative AI makes new text, images or code. An LLM is a model for text.\nText is cut into tokens. The model predicts the next token, adds it, and repeats.\nIt uses the transformer: attention shows which words are important for each other.\nTraining: pre-training on very much text, then fine-tuning to follow instructions.',
      },
      {
        title: 'Words to know',
        trick: 'Token = a piece of a word. Context window = the size of the desk. Temperature = low is cold and exact, high is hot and wild.',
        table: 'Word | Meaning\nToken | A piece of a word; price and limits use tokens\nContext window | How many tokens the model can read at once\nTemperature | Low: same, exact answers. High: more variety\nSystem prompt | Rules for the model\nEmbedding | Numbers that show the meaning of a text\nHallucination | A wrong answer that sounds right',
      },
      {
        title: 'Evaluation',
        trick: 'Two exams: did the search find the right page (recall)? Did the writer stay with the page (faithfulness)?',
        table: 'What | Metric\nWas the right chunk found? | Recall@k, MRR\nIs the answer based on the context? | Faithfulness\nDoes it answer the question? | Answer relevance\nClassification | Precision, recall, F1',
        a: 'Precision: how many found items are right. Recall: how many right items were found.\nKeep a test set of questions and answers, and run it after each change.\nAn LLM can be the judge, but check a part by hand.',
      },
      {
        title: 'Bias and variance',
        trick: 'Bias = always misses to the same side. Variance = shots all over the place. You want the middle of the target.',
        table: 'Problem | Meaning | Sign\nHigh bias | The model is too simple | Bad on training and test\nHigh variance | It learned the noise | Good on training, bad on test',
        a: 'The tradeoff: a stronger model lowers bias but raises variance. Look for the point with the lowest test error.',
      },
      {
        title: 'Precision, recall and F1 with numbers',
        trick: 'Precision = of what I Picked, how many are right. Recall = of the Real ones, how many I found.',
        a: 'Example: 10 spam mails. The model marks 8 as spam, and 6 of them are right.\nPrecision = 6 / 8 = 75%. Recall = 6 / 10 = 60%. F1 = 2 * 0.75 * 0.6 / (0.75 + 0.6) = 67%.\nFor RAG: precision = how many found chunks are useful. Recall = how many useful chunks were found.\nOther checks: people, an LLM as judge, A/B tests, and BLEU or ROUGE for text.',
      },
    ],
  },
  {
    topic: 'RAG & retrieval concepts',
    notes: [
      {
        title: 'RAG in seven steps',
        trick: 'Save: "Load, Clean, Cut, Embed, Store". Ask: "Find, Answer".',
        a: '1. Load the documents.\n2. Clean the text.\n3. Cut it into chunks.\n4. Make an embedding for each chunk.\n5. Save the vectors with metadata.\n6. Question: make its embedding and find similar chunks.\n7. Send the chunks and the question to the LLM, and show sources.\nSteps 1 to 5 are ingestion. Steps 6 and 7 happen for each question.\nRAG means Retrieval-Augmented Generation. Asking ChatGPT or another LLM directly uses mostly its training data. RAG gives it your documents.',
      },
      {
        title: 'Prompt, RAG or fine-tuning?',
        trick: 'Prompt = tell them better. RAG = give them the book. Fine-tuning = send them to school. Start with the cheapest.',
        table: 'Way | Use it when | Cost\nBetter prompt | First step, always | Low\nRAG | The model needs your own or new facts | Medium\nFine-tuning | You need a style, format or special task | High',
        tip: 'New facts: RAG. New behaviour: fine-tuning.',
      },
      {
        title: 'Lexical, semantic and hybrid search',
        trick: 'Lexical = same letters. Semantic = same sense. Hybrid = both eyes open.',
        table: 'Search | Finds | Good for\nLexical (BM25) | The same words | Names, codes, ids\nSemantic (vectors) | The same meaning | Normal questions\nHybrid | Both lists joined | Most real projects',
        a: 'BM25 does not know that "car" and "vehicle" are similar.\nReciprocal Rank Fusion joins two result lists.',
      },
      {
        title: 'How to get better results',
        trick: 'First a big net, then a fine one: search wide, rerank, keep the best 5. Wrong page = wrong answer.',
        a: 'Use hybrid search, then a reranker that sorts the best 20 to 50 chunks again.\nFilter by metadata, such as date or department.\nRewrite the question when it is short or depends on the chat before.\nCheck the retrieval first: if the right chunk is not found, the LLM cannot answer.',
      },
      {
        title: 'Stop hallucinations',
        trick: '"Facts, Format, Freedom to say no": give the text, fix the shape, allow "I do not know".',
        a: 'Give facts with RAG, and say "answer only from the context".\nAllow the answer "I do not know".\nAsk for sources and check them. Use a low temperature.\nAsk for a fixed format (JSON schema) and validate it.\nTest with a list of questions, and let people check important answers.',
        tip: 'You can lower hallucinations, but you cannot remove them completely.',
      },
      {
        title: 'Is BM25 enough?',
        trick: 'BM25 = a word counter. Codes and names: BM25. Meaning: vectors. Do not choose, use both.',
        a: 'BM25 counts words: rare words and short documents get more points.\nQuestion "How do I cancel my plan?" and text "End your subscription": BM25 finds nothing, vectors do.\nQuestion "Error E1042": BM25 is better, because the code must be exact.\nSo use both (hybrid) and a reranker.',
      },
    ],
  },
]
