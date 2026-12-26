import type { Lesson } from '../types/quest';

export const CORE_1_LESSONS: Lesson[] = [
  {
    id: 'day-07-llm-base',
    day: 7,
    phaseId: 'phase-1',
    areaId: 'llm',
    phaseBadge: 'Phase 1 · LLM 01–10',
    title: 'LLM Base (01–10): Tokens, Transformers & Prompting',
    subtitle: 'Understand how language models read text, attend to context, sample words, and follow prompts.',
    estimatedMinutes: 30,
    conceptIds: [
      'llm-01', 'llm-02', 'llm-03', 'llm-04', 'llm-05',
      'llm-06', 'llm-07', 'llm-08', 'llm-09', 'llm-10',
    ],
    beginnerAnalogy:
      'Think of an LLM like a hyper-fast reader reading word pieces ("tokens") through a sliding window. Self-attention lets every word look around the room at other words ("bank" looks at "river" vs "money"), and Temperature is a creativity dial.',
    plainEnglishExplanation: [
      'Models do not read letters—they slice text into **tokens** (sub-word pieces, ~4 characters in English). Both **context windows** (max prompt + output length) and pricing are measured in tokens.',
      'Inside the **Transformer**, **self-attention** lets each token weigh which earlier tokens matter most, while the **KV Cache** saves past key/value vectors so generating the next word stays fast instead of recomputing the whole prompt.',
      'To steer behavior: lower **Temperature** (0.0–0.2) for reliable code/JSON or raise it (0.7+) for brainstorming; set rules in **System Prompts**; give 2–5 examples (**Few-shot**); ask for step-by-step reasoning (**Chain of Thought**); or use **Reasoning Models** on tough logic tasks.',
    ],
    keyTakeaways: [
      'Tokens drive context limits, latency, and API cost—always count tokens before sending giant prompts.',
      'KV Cache avoids recomputing earlier tokens on every generated word.',
      'Combine System Prompt + Few-shot examples + low temperature for predictable production outputs.',
    ],
    commonMistake:
      'Assuming 1 word = 1 token or using high temperature (`0.9`) for strict data extraction where deterministic `0.0` is needed.',
    codeExampleTitle: 'Token Estimator & Prompt Builder in Python',
    codeExample: `def count_approx_tokens(text):
    words = text.split()
    return round(len(words) * 1.35)

system_prompt = "You are a concise Python tutor. Answer in 2 sentences."
user_prompt = "Explain self-attention in plain English."

total = count_approx_tokens(system_prompt) + count_approx_tokens(user_prompt)
print("Estimated input tokens:", total)
print("Recommended temperature for factual Q&A:", 0.1)`,
    codeExampleWalkthrough: [
      'Approximates token count (~1.35 tokens per English word).',
      'Separates standing instructions (`system_prompt`) from user input (`user_prompt`).',
      'Uses low temperature (`0.1`) for factual explanation.',
    ],
    practice: {
      title: 'Check Context Window Budget',
      prompt:
        'Write `fits_context(prompt_tokens, max_output_tokens, window_limit)` that returns `"OK"` if `prompt_tokens + max_output_tokens <= window_limit` else `"TOO_LONG"`. Test with `(3500, 1000, 4096)` and `(2000, 1000, 4096)`.',
      starterCode: `def fits_context(prompt_tokens, max_output_tokens, window_limit):
    if prompt_tokens + max_output_tokens <= window_limit:
        return "OK"
    return "TOO_LONG"

print("Case 1:", fits_context(3500, 1000, 4096))
print("Case 2:", fits_context(2000, 1000, 4096))`,
      hint: 'Remember that context window limits cover BOTH input prompt tokens AND generated output tokens.',
      solutionCode: `def fits_context(prompt_tokens, max_output_tokens, window_limit):
    if prompt_tokens + max_output_tokens <= window_limit:
        return "OK"
    return "TOO_LONG"

print("Case 1:", fits_context(3500, 1000, 4096))
print("Case 2:", fits_context(2000, 1000, 4096))`,
      expectedOutputContains: ['Case 1: TOO_LONG', 'Case 2: OK'],
      verifyNote: 'Case 1 exceeds 4096 (4500 > 4096 -> TOO_LONG) and Case 2 fits (3000 <= 4096 -> OK).',
    },
    animationKind: 'llm-tokens',
    animationTitle: 'Tokenization, Self-Attention & Temperature Lab',
    animationCaption: 'Type text to see token pieces, inspect attention links, and adjust Temperature.',
    quiz: [
      {
        id: 'd7-q1',
        prompt: 'What is a "token" in an LLM?',
        options: [
          'A database password',
          'A piece of text (word, sub-word, or punctuation) that the model reads and prices by',
          'An entire PDF file',
          'A GPU fan speed metric',
        ],
        correctIndex: 1,
        explanation: 'LLMs split text into sub-word tokens before processing; limits and API bills are counted in tokens.',
        conceptTag: 'Tokenization',
      },
      {
        id: 'd7-q2',
        prompt: 'What does Self-Attention allow each token to do?',
        options: [
          'Delete other tokens from disk',
          'Look at other tokens in the context and weigh which ones matter for its meaning',
          'Connect directly to Postgres',
          'Bypass API rate limits',
        ],
        correctIndex: 1,
        explanation: 'Self-attention links related tokens (like matching "it" to the noun earlier in the sentence).',
        conceptTag: 'Self-Attention',
      },
      {
        id: 'd7-q3',
        prompt: 'What is a model’s Context Window?',
        options: [
          'Only the user’s final word',
          'The maximum total tokens (input prompt + generated output) a model can process in one call',
          'The browser viewport width',
          'The number of users online',
        ],
        correctIndex: 1,
        explanation: 'Context window limits cover everything in the single call: system prompt, history, retrieved chunks, and reply.',
        conceptTag: 'Context Windows',
      },
      {
        id: 'd7-q4',
        prompt: 'Why does the KV Cache make LLM generation much faster?',
        options: [
          'It lowers GPU temperature',
          'It stores keys and values from previous tokens so the model doesn’t recompute the entire prompt for each new word',
          'It skips tokenization',
          'It replaces Transformers with SQL',
        ],
        correctIndex: 1,
        explanation: 'Without KV Cache, generating token 500 would recompute attention over tokens 1–499 from scratch.',
        conceptTag: 'KV Cache',
      },
      {
        id: 'd7-q5',
        prompt: 'When should you choose a low Temperature (e.g., 0.0–0.2)?',
        options: [
          'When writing surreal poetry',
          'When you want predictable, consistent answers like classification or data extraction',
          'When you want random hallucinated facts',
          'When compressing images',
        ],
        correctIndex: 1,
        explanation: 'Low temperature sharpens probabilities toward the highest-scoring token, making outputs repeatable.',
        conceptTag: 'Temperature and Top-p',
      },
      {
        id: 'd7-q6',
        prompt: 'What is Few-shot Prompting?',
        options: [
          'Sending 2–5 worked input/output examples inside the prompt so the model copies the pattern',
          'Running a model with 4-bit weights',
          'Asking only 2 questions per day',
          'Disabling system prompts',
        ],
        correctIndex: 0,
        explanation: 'Worked examples show exact formatting and edge-case handling far more clearly than abstract prose rules.',
        conceptTag: 'Few-shot Prompting',
      },
      {
        id: 'd7-q7',
        prompt: 'What does Chain of Thought (CoT) prompting encourage?',
        options: [
          'Shorter single-word answers only',
          'Reasoning step by step before giving the final answer, improving accuracy on multi-step logic',
          'Skipping JSON validation',
          'Caching database rows',
        ],
        correctIndex: 1,
        explanation: 'Writing intermediate reasoning steps gives the model working memory before committing to a final answer.',
        conceptTag: 'Chain of Thought',
      },
      {
        id: 'd7-q8',
        prompt: 'What is the role of a System Prompt?',
        options: [
          'Installing Python packages',
          'Setting standing instructions for the model’s persona, rules, boundaries, and output style',
          'Storing database indexes',
          'Formatting CSS tokens',
        ],
        correctIndex: 1,
        explanation: 'The system prompt defines persistent rules that govern how the assistant responds across turns.',
        conceptTag: 'System Prompts',
      },
      {
        id: 'd7-q9',
        prompt: 'What is the trade-off of Reasoning Models?',
        options: [
          'They cannot read English',
          'They think longer before answering—higher accuracy on hard tasks, but slower and pricier',
          'They have zero latency',
          'They never use tokens',
        ],
        correctIndex: 1,
        explanation: 'Reasoning models spend extra hidden/thinking tokens, raising latency and cost in exchange for stronger problem solving.',
        conceptTag: 'Reasoning Models',
      },
      {
        id: 'd7-q10',
        prompt: 'Which architecture powers GPT, Claude, Gemini, and Llama?',
        options: ['Binary Search Tree', 'Transformer Architecture', 'Bubble Sort', 'Hash Ring'],
        correctIndex: 1,
        explanation: 'Modern LLMs are built on stacked Transformer blocks combining attention and feed-forward layers.',
        conceptTag: 'Transformer Architecture',
      },
    ],
  },
  {
    id: 'day-08-llm-prod',
    day: 8,
    phaseId: 'phase-1',
    areaId: 'llm',
    phaseBadge: 'Phase 1 · LLM 11–20 + Project',
    title: 'LLM Production (11–20): JSON, Pricing, LoRA & Quantization',
    subtitle: 'Make LLM replies reliable, affordable, grounded, and learn how open models are customized.',
    estimatedMinutes: 30,
    conceptIds: [
      'llm-11', 'llm-12', 'llm-13', 'llm-14', 'llm-15',
      'llm-16', 'llm-17', 'llm-18', 'llm-19', 'llm-20',
    ],
    beginnerAnalogy:
      'Structured Outputs are like handing the AI a strict paper form instead of blank paper so your code never fails to read the reply. Quantization is shrinking high-res RAW photos to crisp JPEGs so they fit on a smaller GPU.',
    plainEnglishExplanation: [
      'In production, prose is hard to parse. **Structured Outputs** enforce a JSON schema so every response fits your code. **Prompt Caching** reuses unchanged prompt prefixes to cut cost and latency, while **Token Pricing** tracks separate rates for input, cached, and output tokens.',
      'To reduce **Hallucinations** (confident mistakes), ground answers in retrieved facts, require citations, and tell the model it is allowed to say `"I don\'t know"`. Modern models also accept **Multimodal Inputs** (images, PDFs, audio).',
      'For custom or self-hosted **Open Weights** (Llama, Qwen, Mistral) vs **API-only Closed Models** (GPT, Claude, Gemini): **LoRA** trains tiny adapter weights instead of the whole model; **QLoRA** combines LoRA with 4-bit **Quantization** to fit on one GPU; **Distillation** trains a smaller fast student model from a big teacher.',
    ],
    keyTakeaways: [
      'Always track input, cached, and output token pricing separately—output tokens usually cost 3–5× more.',
      'Permit "I don’t know" and require grounded citations to curb hallucinations.',
      'Build Area 01 Project: a CLI chatbot with system prompt, streaming, JSON mode, and live token + cost counter.',
    ],
    commonMistake:
      'Using `json.loads()` on free-form LLM text without Structured Outputs or retry validation, causing crashes on markdown fences.',
    codeExampleTitle: 'Live Token + Cost Counter (Area 01 Build Logic)',
    codeExample: `def compute_call_cost(input_tokens, cached_tokens, output_tokens):
    # Example rates per 1M tokens
    uncached = max(0, input_tokens - cached_tokens)
    cost = (uncached * 0.15 + cached_tokens * 0.04 + output_tokens * 0.60) / 1_000_000
    return round(cost, 6)

print("Call cost USD:", compute_call_cost(2000, 1500, 300))`,
    codeExampleWalkthrough: [
      'Subtracts cached prefix tokens from total input tokens so cached reads get the discounted rate.',
      'Multiplies output tokens at the higher output price.',
      'Returns the exact USD cost per message for your CLI chatbot counter.',
    ],
    practice: {
      title: 'Build a Safe Structured Output Guard',
      prompt:
        'Write `validate_reply(reply_dict)` that checks `"answer"` and `"confidence"` exist in `reply_dict`. If `"confidence" < 0.5`, return `"I don\'t know — low confidence"`; otherwise return `reply_dict["answer"]`.',
      starterCode: `def validate_reply(reply_dict):
    if "answer" not in reply_dict or "confidence" not in reply_dict:
        return "INVALID_SCHEMA"
    if reply_dict["confidence"] < 0.5:
        return "I don't know — low confidence"
    return reply_dict["answer"]

print(validate_reply({"answer": "Use pgvector.", "confidence": 0.92}))
print(validate_reply({"answer": "Guessing...", "confidence": 0.30}))`,
      hint: 'Check `"answer" not in reply_dict` first, then compare `reply_dict["confidence"] < 0.5`.',
      solutionCode: `def validate_reply(reply_dict):
    if "answer" not in reply_dict or "confidence" not in reply_dict:
        return "INVALID_SCHEMA"
    if reply_dict["confidence"] < 0.5:
        return "I don't know — low confidence"
    return reply_dict["answer"]

print(validate_reply({"answer": "Use pgvector.", "confidence": 0.92}))
print(validate_reply({"answer": "Guessing...", "confidence": 0.30}))`,
      expectedOutputContains: ['Use pgvector.', "I don't know"],
      verifyNote: 'High confidence prints the answer; low confidence triggers the safe fallback.',
    },
    animationKind: 'llm-tokens',
    animationTitle: 'Token Pricing, Caching & JSON Output Inspector',
    animationCaption: 'Adjust cached vs output tokens to see real cost impact and inspect JSON schema validation.',
    buildProjectNote: 'Area 01 Project: CLI Chatbot with system prompt, streaming replies, JSON output mode, and live token + cost counter.',
    quiz: [
      {
        id: 'd8-q1',
        prompt: 'Why use Structured Outputs (JSON Schema enforcement)?',
        options: [
          'To make responses poetic',
          'So your Python backend can reliably parse every reply into expected fields without crashing',
          'To remove the need for API keys',
          'To double the context window',
        ],
        correctIndex: 1,
        explanation: 'Enforcing a JSON schema guarantees fields, types, and enums match what your application code expects.',
        conceptTag: 'Structured Outputs',
      },
      {
        id: 'd8-q2',
        prompt: 'How does Prompt Caching save money and latency?',
        options: [
          'By deleting user history',
          'By reusing computation for an identical prompt prefix (like a long system prompt or document) across calls',
          'By turning Python into C',
          'By disabling output tokens',
        ],
        correctIndex: 1,
        explanation: 'Keeping static instructions at the start of the prompt lets providers reuse cached KV states at a lower price.',
        conceptTag: 'Prompt Caching',
      },
      {
        id: 'd8-q3',
        prompt: 'Which combination reduces LLM hallucinations best?',
        options: [
          'Raising temperature to 1.5',
          'Grounding in retrieved context, requiring citations, and allowing the model to say "I don\'t know"',
          'Removing system prompts',
          'Using shorter variable names',
        ],
        correctIndex: 1,
        explanation: 'Giving the model verified context and explicit permission to abstain cuts fabricated confident answers.',
        conceptTag: 'Hallucinations',
      },
      {
        id: 'd8-q4',
        prompt: 'In LLM pricing, which tokens typically cost the most per million?',
        options: ['Cached input tokens', 'Uncached input tokens', 'Output (generated) tokens', 'Whitespace'],
        correctIndex: 2,
        explanation: 'Output tokens are generated sequentially one by one, so providers charge significantly more per output token.',
        conceptTag: 'Token Pricing',
      },
      {
        id: 'd8-q5',
        prompt: 'What does LoRA do during fine-tuning?',
        options: [
          'Rewrites all billions of model weights from scratch',
          'Trains small low-rank adapter matrices while keeping the base weights frozen',
          'Deletes the tokenizer',
          'Converts JSON into SQL',
        ],
        correctIndex: 1,
        explanation: 'LoRA updates a tiny fraction of parameters, making domain adaptation vastly cheaper and faster.',
        conceptTag: 'Fine-tuning with LoRA',
      },
      {
        id: 'd8-q6',
        prompt: 'What makes QLoRA fit fine-tuning onto a single GPU?',
        options: [
          'It runs LoRA adapters on top of a 4-bit quantized base model',
          'It skips training completely',
          'It uses CSS grids',
          'It only trains on 1 word',
        ],
        correctIndex: 0,
        explanation: 'Quantizing the frozen base model to 4-bit dramatically shrinks VRAM while LoRA adapters remain trainable.',
        conceptTag: 'QLoRA',
      },
      {
        id: 'd8-q7',
        prompt: 'What is Quantization?',
        options: [
          'Storing model weights in fewer bits (e.g., 8-bit or 4-bit instead of 16-bit) to cut memory and boost speed',
          'Counting the number of users',
          'Splitting PDFs into chunks',
          'Adding extra layers to a model',
        ],
        correctIndex: 0,
        explanation: 'Lower precision shrinks VRAM footprint and speeds inference, trading a small quality margin.',
        conceptTag: 'Quantization',
      },
      {
        id: 'd8-q8',
        prompt: 'What is Knowledge Distillation?',
        options: [
          'Training a small fast "student" model to mimic outputs from a larger "teacher" model',
          'Encrypting API keys',
          'Running Docker Compose',
          'Joining SQL tables',
        ],
        correctIndex: 0,
        explanation: 'Distillation captures high-quality behavior from a frontier model inside a lightweight model cheap to serve.',
        conceptTag: 'Distillation',
      },
      {
        id: 'd8-q9',
        prompt: 'What is the core difference between Open Weights (Llama, Qwen, Mistral) and Closed API models (GPT, Claude, Gemini)?',
        options: [
          'Open weights cannot read code',
          'You can download and self-host open weights on your own GPUs; closed models are accessed only via provider APIs',
          'Closed models do not use tokens',
          'Open weights never need GPUs',
        ],
        correctIndex: 1,
        explanation: 'Open-weight models offer full privacy, custom hosting, and fine-tuning control; closed APIs offer zero-ops frontier capability.',
        conceptTag: 'Open vs Closed Models',
      },
      {
        id: 'd8-q10',
        prompt: 'What does Multimodal Input mean?',
        options: [
          'Running two Python files',
          'Sending images, PDFs, or audio alongside text in a model call',
          'Using two databases',
          'Writing two system prompts',
        ],
        correctIndex: 1,
        explanation: 'Multimodal models natively understand visual, audio, and document inputs alongside text.',
        conceptTag: 'Multimodal Inputs',
      },
    ],
  },
  {
    id: 'day-09-rag-base',
    day: 9,
    phaseId: 'phase-2',
    areaId: 'rag',
    phaseBadge: 'Phase 2 · RAG 01–10',
    title: 'RAG Base (01–10): Embeddings, Vector DBs & Hybrid Search',
    subtitle: 'Make models answer from your own documents using semantic vectors, pgvector, BM25, and reranking.',
    estimatedMinutes: 30,
    conceptIds: [
      'rag-01', 'rag-02', 'rag-03', 'rag-04', 'rag-05',
      'rag-06', 'rag-07', 'rag-08', 'rag-09', 'rag-10',
    ],
    beginnerAnalogy:
      'An embedding turns a sentence into GPS coordinates on a "meaning map" so `"refund policy"` and `"get my money back"` land right next to each other. Hybrid search checks BOTH meaning (vectors) and exact product codes (BM25 keywords), then a Reranker picks the top winners.',
    plainEnglishExplanation: [
      '**Embeddings** convert text into lists of numbers (vectors), and **Cosine Similarity** (`1.0` = identical direction) finds passages with matching meaning. Before embedding, **Chunking Strategies** split large files into focused pieces so search hits exact facts.',
      'You store vectors in **Vector Databases** (Qdrant, Pinecone, Weaviate, Chroma) or directly inside Postgres using **pgvector** with fast **HNSW Indexes** and **Metadata Filtering** (by date, tenant, or doc type).',
      'Because pure vector search can miss exact IDs or acronyms (like `"ERR_409"`), production RAG uses **Hybrid Search** (combining vector + **BM25 Keyword Search** via Reciprocal Rank Fusion) followed by a **Reranking** model to push the best chunks to the top.',
    ],
    keyTakeaways: [
      'Vectors capture meaning; BM25 captures exact names/codes—Hybrid Search gives you both.',
      'Always filter metadata (like `tenant_id` or `doc_type`) before or during vector retrieval.',
      'Rerank top 20 candidates down to the best 3–5 chunks before stuffing them into the LLM prompt.',
    ],
    commonMistake:
      'Using giant 3,000-word chunks or relying on vector search alone when users search for exact SKUs, names, or error codes.',
    codeExampleTitle: 'Cosine Similarity & Hybrid Score Merger in Python',
    codeExample: `def dot_product(a, b):
    return round(sum(x * y for x, y in zip(a, b)), 3)

# Pretend unit vectors for meaning similarity
q_vec = [0.8, 0.6]
chunk_a = [0.78, 0.62]  # close meaning
chunk_b = [0.1, 0.99]   # different topic

print("Similarity A:", dot_product(q_vec, chunk_a))
print("Similarity B:", dot_product(q_vec, chunk_b))`,
    codeExampleWalkthrough: [
      'For normalized unit vectors, dot product equals Cosine Similarity.',
      'Chunk A points in almost the same direction as the query (`0.996`), while Chunk B scores lower.',
      'Higher cosine similarity ranks Chunk A higher for the LLM prompt.',
    ],
    practice: {
      title: 'Implement Reciprocal Rank Fusion (RRF)',
      prompt:
        'Compute the RRF hybrid score for a chunk ranked `vec_rank = 2` in vector search and `kw_rank = 1` in BM25 using `1 / (60 + vec_rank) + 1 / (60 + kw_rank)` rounded to 4 decimals.',
      starterCode: `def rrf_score(vec_rank, kw_rank, k=60):
    score = (1 / (k + vec_rank)) + (1 / (k + kw_rank))
    return round(score, 4)

print("Chunk Hybrid RRF:", rrf_score(2, 1))`,
      hint: 'Use `1 / (k + vec_rank) + 1 / (k + kw_rank)` and `round(score, 4)`.',
      solutionCode: `def rrf_score(vec_rank, kw_rank, k=60):
    score = (1 / (k + vec_rank)) + (1 / (k + kw_rank))
    return round(score, 4)

print("Chunk Hybrid RRF:", rrf_score(2, 1))`,
      expectedOutputContains: ['Chunk Hybrid RRF:', '0.0325'],
      verifyNote: 'Should print `Chunk Hybrid RRF: 0.0325`.',
    },
    animationKind: 'rag-vectors',
    animationTitle: 'Vector Space, Chunking & Hybrid Search Lab',
    animationCaption: 'Explore semantic similarity on a 2D embedding map and compare Vector vs BM25 vs Hybrid ranking.',
    quiz: [
      {
        id: 'd9-q1',
        prompt: 'What does an Embedding convert text into?',
        options: [
          'An HTML table',
          'A list of numbers (a vector) where similar meanings sit close together',
          'A SQL password',
          'A Docker image',
        ],
        correctIndex: 1,
        explanation: 'Embeddings map semantic meaning into numeric coordinates so similar concepts cluster together.',
        conceptTag: 'Embeddings',
      },
      {
        id: 'd9-q2',
        prompt: 'What does a Cosine Similarity score of `1.0` mean?',
        options: [
          'Completely opposite meanings',
          'Two vectors point in the exact same direction (highest similarity)',
          'Zero overlap',
          'An HTTP error',
        ],
        correctIndex: 1,
        explanation: 'Cosine similarity measures the angle between vectors: `1.0` = identical direction, `0` = unrelated, `-1` = opposite.',
        conceptTag: 'Cosine Similarity',
      },
      {
        id: 'd9-q3',
        prompt: 'Why do we split documents into chunks before embedding?',
        options: [
          'Because Python cannot read long strings',
          'Smaller focused chunks match specific questions precisely instead of diluting meaning across 50 pages',
          'To delete punctuation',
          'To slow down search',
        ],
        correctIndex: 1,
        explanation: 'Embedding an entire book into one vector blurs all topics together; chunking keeps each vector focused on one idea.',
        conceptTag: 'Chunking Strategies',
      },
      {
        id: 'd9-q4',
        prompt: 'What is `pgvector`?',
        options: [
          'A JavaScript animation library',
          'A Postgres extension that adds vector columns and similarity search inside your existing database',
          'A GPU brand',
          'A Python linter',
        ],
        correctIndex: 1,
        explanation: '`pgvector` lets you keep relational data, metadata filters, and vector embeddings together in Postgres.',
        conceptTag: 'pgvector',
      },
      {
        id: 'd9-q5',
        prompt: 'Why do vector databases use HNSW indexes?',
        options: [
          'To run approximate nearest-neighbor search in milliseconds across millions of vectors',
          'To encrypt API keys',
          'To format Markdown',
          'To replace HTTP',
        ],
        correctIndex: 0,
        explanation: 'Scanning millions of vectors one by one is slow; graph-based HNSW indexes find nearest neighbors fast.',
        conceptTag: 'HNSW Indexes',
      },
      {
        id: 'd9-q6',
        prompt: 'What weakness of vector search does BM25 Keyword Search fix?',
        options: [
          'Vector search cannot compare numbers',
          'BM25 catches exact product codes, IDs, and rare proper nouns that semantic embeddings can blur',
          'BM25 generates images',
          'BM25 replaces the LLM',
        ],
        correctIndex: 1,
        explanation: 'Exact lexical matching excels on error codes (`ERR_409`), part numbers, and names.',
        conceptTag: 'BM25 Keyword Search',
      },
      {
        id: 'd9-q7',
        prompt: 'What is Hybrid Search?',
        options: [
          'Running two chatbots at once',
          'Merging keyword (BM25) and semantic vector results (e.g. via Reciprocal Rank Fusion)',
          'Using both Windows and Mac',
          'Searching without indexes',
        ],
        correctIndex: 1,
        explanation: 'Hybrid search combines semantic recall with exact keyword precision.',
        conceptTag: 'Hybrid Search',
      },
      {
        id: 'd9-q8',
        prompt: 'What does a Reranker do in a RAG pipeline?',
        options: [
          'Re-scores the top retrieved candidate chunks together with the query so only the strongest chunks enter the prompt',
          'Deletes the vector database',
          'Trains a base LLM',
          'Compresses PNG files',
        ],
        correctIndex: 0,
        explanation: 'Cross-encoder rerankers examine query + chunk pairs deeply to put the most relevant chunks first.',
        conceptTag: 'Reranking',
      },
      {
        id: 'd9-q9',
        prompt: 'Why is Metadata Filtering important in RAG?',
        options: [
          'It lets you restrict search by date, document type, or user permissions before reading chunks',
          'It turns floats into booleans',
          'It disables chunking',
          'It increases latency on purpose',
        ],
        correctIndex: 0,
        explanation: 'Metadata filters prevent searching outdated docs or leaking another customer’s private files.',
        conceptTag: 'Metadata Filtering',
      },
      {
        id: 'd9-q10',
        prompt: 'Which tool family stores embeddings and performs fast nearest-neighbor search?',
        options: ['Vector Databases (Qdrant, Pinecone, Weaviate, Chroma)', 'CSS Preprocessors', 'SSH Keys', 'Git Hooks'],
        correctIndex: 0,
        explanation: 'Purpose-built vector DBs and `pgvector` index and query high-dimensional embeddings efficiently.',
        conceptTag: 'Vector Databases',
      },
    ],
  },
  {
    id: 'day-10-rag-prod',
    day: 10,
    phaseId: 'phase-2',
    areaId: 'rag',
    phaseBadge: 'Phase 2 · RAG 11–20 + Project',
    title: 'RAG Production (11–20): HyDE, Citations & Recall@k',
    subtitle: 'Upgrade retrieval accuracy with query rewriting, contextual chunks, citations, and ranking metrics.',
    estimatedMinutes: 30,
    conceptIds: [
      'rag-11', 'rag-12', 'rag-13', 'rag-14', 'rag-15',
      'rag-16', 'rag-17', 'rag-18', 'rag-19', 'rag-20',
    ],
    beginnerAnalogy:
      'Parent-Child Chunking is like searching a book’s detailed index card (small child chunk) to find the exact page, then handing the whole page (parent section) to the reader so context isn’t cut off mid-sentence.',
    plainEnglishExplanation: [
      'Real user queries are messy ("why slow?"). **Query Rewriting** expands them into clear search queries, **HyDE** embeds a hypothetical answer to match document style, **Contextual Retrieval** prepends a brief note explaining where each chunk sits, and **Parent-Child Chunking** searches small chunks but feeds larger parent context.',
      'Clean **Document Parsing** extracts tables and headings from messy PDFs, **Citations** link claims back to exact source chunks, **GraphRAG** maps entity relationships for multi-hop questions, and **Agentic RAG** lets an agent search iteratively across sources.',
      'Measure retrieval quality objectively: **Recall@k** checks what share of relevant chunks appeared in the top `k` results, while **MRR** and **nDCG** reward putting the best chunk near position #1.',
    ],
    keyTakeaways: [
      'Garbage in, garbage out: clean PDF/table parsing often boosts RAG accuracy more than swapping LLMs.',
      'Always measure Recall@5 on a fixed test set before and after changing chunk size or retrieval logic.',
      'Build Area 02 Project: Chat with your PDFs using pgvector, hybrid search + reranking, citations, and Recall@5 on 30 questions.',
    ],
    commonMistake:
      'Tweaking chunk sizes blindly without measuring `Recall@5` — you cannot know if retrieval improved or regressed.',
    codeExampleTitle: 'Measuring Recall@k on Retrieved Chunk IDs',
    codeExample: `def recall_at_k(retrieved_ids, relevant_ids, k=5):
    top_k = retrieved_ids[:k]
    hits = 0
    for r in relevant_ids:
        if r in top_k:
            hits += 1
    return round(hits / len(relevant_ids), 2)

retrieved = ["c9", "c2", "c5", "c1", "c8", "c4"]
relevant = ["c2", "c4", "c5"]
print("Recall@5:", recall_at_k(retrieved, relevant, 5))`,
    codeExampleWalkthrough: [
      'Slices `retrieved_ids[:k]` to inspect only the top `k` chunks sent to the LLM.',
      'Counts how many ground-truth `relevant_ids` made it into `top_k`.',
      'Divides hits by total relevant chunks (`2 / 3 = 0.67`).',
    ],
    practice: {
      title: 'Format Grounded Citations & Compute Recall@3',
      prompt:
        'Compute `recall_at_3` for `retrieved = ["c1", "c4", "c2", "c7"]` and `relevant = ["c2", "c4"]`, and print `"Recall@3:"` alongside the score.',
      starterCode: `def recall_at_k(retrieved_ids, relevant_ids, k):
    top_k = retrieved_ids[:k]
    hits = sum(1 for r in relevant_ids if r in top_k)
    return round(hits / len(relevant_ids), 2)

retrieved = ["c1", "c4", "c2", "c7"]
relevant = ["c2", "c4"]
print("Recall@3:", recall_at_k(retrieved, relevant, 3))`,
      hint: 'Both `"c4"` and `"c2"` appear in the first 3 items of `retrieved`, so `Recall@3` should be `1.0`.',
      solutionCode: `def recall_at_k(retrieved_ids, relevant_ids, k):
    top_k = retrieved_ids[:k]
    hits = sum(1 for r in relevant_ids if r in top_k)
    return round(hits / len(relevant_ids), 2)

retrieved = ["c1", "c4", "c2", "c7"]
relevant = ["c2", "c4"]
print("Recall@3:", recall_at_k(retrieved, relevant, 3))`,
      expectedOutputContains: ['Recall@3:', '1'],
      verifyNote: 'Should output `Recall@3: 1` (or `1.0`).',
    },
    animationKind: 'rag-vectors',
    animationTitle: 'Parent-Child Chunking & Recall@k Evaluator',
    animationCaption: 'Adjust top-k and chunking strategy to see how Recall@k and citation grounding respond.',
    buildProjectNote: 'Area 02 Project: Chat with your PDFs (parse, chunk, pgvector, hybrid + rerank, citations, Recall@5 on 30 questions).',
    quiz: [
      {
        id: 'd10-q1',
        prompt: 'What does Recall@5 measure in a RAG system?',
        options: [
          'How fast the GPU spins',
          'Out of all truly relevant chunks for a question, what fraction appeared in the top 5 retrieved results',
          'The price of 5 tokens',
          'How many users logged in',
        ],
        correctIndex: 1,
        explanation: 'Recall@k measures whether retrieval actually finds the needed source chunks inside the top `k` slots.',
        conceptTag: 'Recall@k',
      },
      {
        id: 'd10-q2',
        prompt: 'What is the core idea behind Parent-Child Chunking?',
        options: [
          'Delete small chunks',
          'Embed and match small chunks for precision, then pass their larger parent section to the LLM for rich context',
          'Only index page 1 of a PDF',
          'Merge unrelated PDFs together',
        ],
        correctIndex: 1,
        explanation: 'Small chunks match exact facts cleanly, while parent sections give the LLM surrounding context.',
        conceptTag: 'Parent-Child Chunking',
      },
      {
        id: 'd10-q3',
        prompt: 'How does HyDE (Hypothetical Document Embeddings) work?',
        options: [
          'The LLM writes a hypothetical answer first, embeds that answer, and searches the vector DB with it',
          'It hides API keys in headers',
          'It deletes low-score chunks',
          'It converts PDFs to audio',
        ],
        correctIndex: 0,
        explanation: 'A hypothetical answer often uses vocabulary closer to actual document chunks than a short user question.',
        conceptTag: 'HyDE',
      },
      {
        id: 'd10-q4',
        prompt: 'What does Contextual Retrieval add to each chunk before indexing?',
        options: [
          'Random numbers',
          'A short LLM-generated note stating where the chunk sits inside the full document (so pronouns/sections aren’t lost)',
          'A CSS color token',
          'A JWT signature',
        ],
        correctIndex: 1,
        explanation: 'Prepending context like "From Q3 2026 ACME Revenue section..." prevents orphaned chunks from losing meaning.',
        conceptTag: 'Contextual Retrieval',
      },
      {
        id: 'd10-q5',
        prompt: 'Why are Citations essential in a production RAG app?',
        options: [
          'Users can click and verify which exact source chunks backed each claim',
          'They eliminate the need for embeddings',
          'They speed up Docker builds',
          'They bypass rate limits',
        ],
        correctIndex: 0,
        explanation: 'Source citations build user trust and let reviewers catch subtle misinterpretations immediately.',
        conceptTag: 'Citations',
      },
      {
        id: 'd10-q6',
        prompt: 'When is GraphRAG especially helpful over flat vector search?',
        options: [
          'Single-fact lookups only',
          'Connect-the-dots questions spanning relationships across many entities and documents',
          'Counting characters in a string',
          'Sending emails',
        ],
        correctIndex: 1,
        explanation: 'Knowledge graphs capture entity relationships explicitly, enabling multi-hop reasoning across documents.',
        conceptTag: 'GraphRAG',
      },
      {
        id: 'd10-q7',
        prompt: 'What do MRR and nDCG reward compared to plain Recall@k?',
        options: [
          'Putting the right chunk near the very top of the ranked results (#1 vs #10)',
          'Returning more irrelevant chunks',
          'Ignoring ranking order completely',
          'Only measuring latency',
        ],
        correctIndex: 0,
        explanation: 'Both MRR and nDCG are rank-aware metrics—position #1 scores higher than position #5.',
        conceptTag: 'MRR and nDCG',
      },
      {
        id: 'd10-q8',
        prompt: 'What makes Agentic RAG different from standard single-shot RAG?',
        options: [
          'It never uses a vector DB',
          'An agent decides when to search, which source to query, and whether to refine and search again',
          'It skips prompts',
          'It runs without an LLM',
        ],
        correctIndex: 1,
        explanation: 'Agentic RAG can decompose complex queries, rewrite failed searches, and gather multiple pieces of evidence.',
        conceptTag: 'Agentic RAG',
      },
      {
        id: 'd10-q9',
        prompt: 'Why does Document Parsing matter so much for PDFs?',
        options: [
          'Garbled tables and multi-column text ruin chunk quality before embeddings even run',
          'PDFs are already pure JSON',
          'Parsing replaces reranking',
          'Parsing compiles Python',
        ],
        correctIndex: 0,
        explanation: 'Cleanly extracting headings, lists, and tables ensures chunks remain coherent and searchable.',
        conceptTag: 'Document Parsing',
      },
      {
        id: 'd10-q10',
        prompt: 'What does Query Rewriting fix?',
        options: [
          'Vague or follow-up user questions ("what about last year?") before searching the vector DB',
          'Broken SQL indexes',
          'Expired JWTs',
          'Missing `.gitignore` rules',
        ],
        correctIndex: 0,
        explanation: 'Rewriting resolves pronouns and expands shorthand into self-contained search queries.',
        conceptTag: 'Query Rewriting',
      },
    ],
  },
  {
    id: 'day-11-agents-base',
    day: 11,
    phaseId: 'phase-3',
    areaId: 'agents',
    phaseBadge: 'Phase 3 · AI Agents 01–10',
    title: 'AI Agents Base (01–10): Tool Calling, ReAct & MCP',
    subtitle: 'Give models tools, memory, planning, reflection, and standard MCP connections inside an agent loop.',
    estimatedMinutes: 30,
    conceptIds: [
      'agt-01', 'agt-02', 'agt-03', 'agt-04', 'agt-05',
      'agt-06', 'agt-07', 'agt-08', 'agt-09', 'agt-10',
    ],
    beginnerAnalogy:
      'A chatbot only talks. An AI Agent is like a chef with hands: it thinks ("I need the current price"), calls a tool (`search_web`), reads the result, reflects if anything looks off, and repeats until the dish is finished.',
    plainEnglishExplanation: [
      'In **Tool Calling**, the LLM does *not* execute code itself—it outputs a structured tool name + arguments (`{"tool": "get_weather", "args": {"city": "Pune"}}`). Your Python code runs the tool and feeds the result back into **The Agent Loop**.',
      'The classic **ReAct Pattern** alternates Reasoning + Acting. Adding **Planning** breaks big goals into steps, **Reflection** checks outputs for errors, **Short-term Memory** lives in the current context window, and **Long-term Memory** persists facts across sessions in files/DBs.',
      '**MCP (Model Context Protocol)** standardizes how **MCP Servers** expose tools/resources/prompts so any **MCP Client** (IDE, agent, chat app) can plug into them cleanly, while **Agent Skills** load task-specific instructions only when needed.',
    ],
    keyTakeaways: [
      'Remember: the model *requests* a tool call; your backend code executes it safely and returns the observation.',
      'Keep Security 01–04 in mind before handing agents real tools—untrusted tool output can contain prompt injections.',
      'MCP avoids writing custom one-off tool glue for every new IDE or agent framework.',
    ],
    commonMistake:
      'Assuming the LLM executes tools itself or letting untrusted model arguments run directly in a shell without validation.',
    codeExampleTitle: 'Minimal ReAct Agent Loop with Tool Dispatch',
    codeExample: `def run_tool(name, arg):
    if name == "lookup_price":
        prices = {"gpu": 1.2, "cpu": 0.1}
        return prices.get(arg, "unknown")
    return "unknown_tool"

plan = [("lookup_price", "gpu"), ("done", "GPU costs $1.20/hr")]
for step_num, (action, arg) in enumerate(plan, 1):
    if action == "done":
        print(f"Step {step_num} [Final]:", arg)
    else:
        obs = run_tool(action, arg)
        print(f"Step {step_num} [Tool {action}({arg})] -> {obs}")`,
    codeExampleWalkthrough: [
      'Defines a safe allow-listed tool dispatcher (`run_tool`).',
      'Loops through Think -> Act -> Observe steps.',
      'Stops cleanly once the `"done"` action is reached.',
    ],
    practice: {
      title: 'Add a Safe Calculator Tool to the Agent Dispatcher',
      prompt:
        'Extend `dispatch_tool(tool_name, a, b)` to support `"add"` and `"multiply"`, returning `"BLOCKED_TOOL"` for any unknown tool name. Test both valid and blocked calls.',
      starterCode: `def dispatch_tool(tool_name, a, b):
    if tool_name == "add":
        return a + b
    elif tool_name == "multiply":
        return a * b
    return "BLOCKED_TOOL"

print("Add:", dispatch_tool("add", 3, 4))
print("Unknown:", dispatch_tool("delete_db", 1, 2))`,
      hint: 'Only allow `"add"` and `"multiply"` explicitly; return `"BLOCKED_TOOL"` otherwise.',
      solutionCode: `def dispatch_tool(tool_name, a, b):
    if tool_name == "add":
        return a + b
    elif tool_name == "multiply":
        return a * b
    return "BLOCKED_TOOL"

print("Add:", dispatch_tool("add", 3, 4))
print("Unknown:", dispatch_tool("delete_db", 1, 2))`,
      expectedOutputContains: ['Add: 7', 'Unknown: BLOCKED_TOOL'],
      verifyNote: 'Valid tool returns 7 and unknown tool returns BLOCKED_TOOL.',
    },
    animationKind: 'agent-react',
    animationTitle: 'ReAct Agent Loop & MCP Tool Stepper',
    animationCaption: 'Step through Think -> Tool Call -> Observation -> Reflection -> Final Answer with step limits.',
    quiz: [
      {
        id: 'd11-q1',
        prompt: 'Who actually executes a tool function during LLM Tool Calling?',
        options: [
          'The LLM runs code inside its neural network weights',
          'The LLM returns a tool name + JSON arguments, and YOUR application code executes it and sends back the result',
          'The browser CSS engine',
          'GitHub Actions automatically',
        ],
        correctIndex: 1,
        explanation: 'Models only emit structured tool-call requests; your backend validates and runs them.',
        conceptTag: 'Tool Calling',
      },
      {
        id: 'd11-q2',
        prompt: 'What are the core phases of The Agent Loop?',
        options: [
          'Compile -> Reboot -> Format',
          'Think -> Call a tool -> Read the result -> Repeat until done',
          'Embed -> Quantize -> Drop',
          'Write HTML -> Deploy -> Sleep',
        ],
        correctIndex: 1,
        explanation: 'An agent iterates between reasoning, tool execution, and observing tool outputs until the goal is satisfied.',
        conceptTag: 'The Agent Loop',
      },
      {
        id: 'd11-q3',
        prompt: 'What does ReAct stand for?',
        options: [
          'React.js Frontend Components',
          'Reasoning and Acting in alternating steps',
          'Read and Archive',
          'Recursive Activation',
        ],
        correctIndex: 1,
        explanation: 'The ReAct pattern interleaves explicit reasoning traces with tool actions and observations.',
        conceptTag: 'ReAct Pattern',
      },
      {
        id: 'd11-q4',
        prompt: 'What is the difference between Short-term and Long-term Agent Memory?',
        options: [
          'Short-term lives in the current context window; Long-term persists outside context (files/DB/vector store) across sessions',
          'Short-term uses Postgres; Long-term uses RAM',
          'They are identical',
          'Long-term only lasts 1 second',
        ],
        correctIndex: 0,
        explanation: 'Context vanishes when a session ends unless facts are saved externally to files or a database.',
        conceptTag: 'Short vs Long-term Memory',
      },
      {
        id: 'd11-q5',
        prompt: 'What problem does MCP (Model Context Protocol) solve?',
        options: [
          'It replaces Python with Rust',
          'It provides one open standard for servers to expose tools, resources, and prompts to any compatible client/agent',
          'It trains base LLMs faster',
          'It eliminates SQL indexes',
        ],
        correctIndex: 1,
        explanation: 'Build an MCP server once and any MCP client (IDE, desktop app, custom agent) can discover and use its tools.',
        conceptTag: 'MCP Servers & Clients',
      },
      {
        id: 'd11-q6',
        prompt: 'Why does Reflection help an agent?',
        options: [
          'The agent reviews its own draft or error and corrects mistakes before returning to the user',
          'It mirrors monitor brightness',
          'It deletes memory',
          'It skips tool validation',
        ],
        correctIndex: 0,
        explanation: 'A self-critique step catches missing citations, syntax errors, or incomplete answers.',
        conceptTag: 'Reflection',
      },
      {
        id: 'd11-q7',
        prompt: 'What are Agent Skills?',
        options: [
          'GPU overclocking profiles',
          'Modular folders of instructions and scripts loaded dynamically only when a task matches them',
          'Hardcoded passwords',
          'CSS keyframes',
        ],
        correctIndex: 1,
        explanation: 'Lazy-loading specialized instructions keeps the base context window small and focused.',
        conceptTag: 'Agent Skills',
      },
      {
        id: 'd11-q8',
        prompt: 'Why should an agent create a Plan on complex tasks?',
        options: [
          'To break a large ambiguous goal into ordered steps and update the plan as tool observations arrive',
          'To avoid using any tools',
          'To triple token pricing',
          'To disable logging',
        ],
        correctIndex: 0,
        explanation: 'Explicit planning reduces wandering and keeps multi-step execution on track.',
        conceptTag: 'Planning',
      },
      {
        id: 'd11-q9',
        prompt: 'Before giving an agent real tools (web, email, DB writes), what does the roadmap advise reading?',
        options: ['CSS Grid specs', 'AI Security 01–04 (prompt injection & risks)', 'Audio codecs', 'Font licenses'],
        correctIndex: 1,
        explanation: 'Page 2 explicitly warns: "Read Security 01–04 before you give an agent real tools."',
        conceptTag: 'Agent Safety',
      },
      {
        id: 'd11-q10',
        prompt: 'In an MCP architecture, which side hosts the user’s chat UI or agent and connects to tool providers?',
        options: ['MCP Client', 'HNSW Index', 'Docker Daemon', 'BM25 Tokenizer'],
        correctIndex: 0,
        explanation: 'MCP Clients connect to one or more MCP Servers to discover and invoke tools.',
        conceptTag: 'MCP Clients',
      },
    ],
  },
  {
    id: 'day-12-agents-prod',
    day: 12,
    phaseId: 'phase-3',
    areaId: 'agents',
    phaseBadge: 'Phase 3 · AI Agents 11–20 + Project',
    title: 'AI Agents Production (11–20): Multi-Agent, Checkpoints & Guardrails',
    subtitle: 'Orchestrate reliable agents with handoffs, state checkpoints, human approvals, and stop conditions.',
    estimatedMinutes: 30,
    conceptIds: [
      'agt-11', 'agt-12', 'agt-13', 'agt-14', 'agt-15',
      'agt-16', 'agt-17', 'agt-18', 'agt-19', 'agt-20',
    ],
    beginnerAnalogy:
      'An Orchestrator-Worker team is like an editor assigning three reporters to research different chapters in parallel and merging their drafts. Checkpoints are video-game save points so if a risky step pauses for Human Approval, you resume without restarting.',
    plainEnglishExplanation: [
      'Single prompts get overwhelmed when given 20 tools. **Multi-agent Handoffs** pass control to a specialist agent, while the **Orchestrator-Worker Pattern** splits work across parallel workers and merges results. Frameworks like **LangGraph** (explicit state graphs) and **OpenAI Agents SDK** (lightweight handoffs/tracing) structure these flows.',
      'Production agents need **State and Checkpoints** to pause, resume, or replay failed runs, plus **Human in the Loop** approval before irreversible actions like deleting data or sending emails.',
      'Keep runs bounded and sharp with **Context Engineering** (curating only relevant state/tools each turn), **Context Compaction** (summarizing old history), **Stop Conditions** (step limits, budgets, timeouts), and the **A2A Protocol** for cross-team agent collaboration.',
    ],
    keyTakeaways: [
      'Start with one well-tooled agent before adding multi-agent complexity; add handoffs only when roles diverge.',
      'Every production agent MUST enforce stop conditions (`max_steps`, `max_budget_usd`, timeout).',
      'Build Area 03 Project: Research Agent with search + fetch tools, written plan, step limit, saved memory, and custom MCP server.',
    ],
    commonMistake:
      'Letting an agent run unbounded loops or auto-execute destructive actions (`delete`, `charge_card`, `send_email`) without Human-in-the-Loop approval.',
    codeExampleTitle: 'Agent Stop Conditions & Human-in-the-Loop Gate',
    codeExample: `def check_agent_step(step, max_steps, spent_usd, budget_usd, action):
    if step > max_steps:
        return "STOP: max_steps reached"
    if spent_usd >= budget_usd:
        return "STOP: budget exhausted"
    if action in ["send_email", "delete_row"]:
        return "PAUSE: human approval required"
    return "CONTINUE"

print(check_agent_step(2, 5, 0.12, 1.0, "web_search"))
print(check_agent_step(3, 5, 0.20, 1.0, "send_email"))`,
    codeExampleWalkthrough: [
      'Checks hard stop limits (`max_steps` and `budget_usd`) before every step.',
      'Detects irreversible actions and pauses for human confirmation.',
      'Only safe read actions continue automatically.',
    ],
    practice: {
      title: 'Implement Context Compaction',
      prompt:
        'Write `compact_history(messages, keep_last=2)` so if `len(messages) > keep_last`, it returns `["[Summary of earlier steps]"] + messages[-keep_last:]`, else returns `messages`.',
      starterCode: `def compact_history(messages, keep_last=2):
    if len(messages) > keep_last:
        return ["[Summary of earlier steps]"] + messages[-keep_last:]
    return messages

history = ["Step 1", "Step 2", "Step 3", "Step 4"]
print(compact_history(history, 2))`,
      hint: 'Use Python slicing `messages[-2:]` (or `messages[-keep_last:]`) to preserve the latest messages.',
      solutionCode: `def compact_history(messages, keep_last=2):
    if len(messages) > keep_last:
        return ["[Summary of earlier steps]"] + messages[-keep_last:]
    return messages

history = ["Step 1", "Step 2", "Step 3", "Step 4"]
print(compact_history(history, 2))`,
      expectedOutputContains: ['[Summary of earlier steps]', 'Step 3', 'Step 4'],
      verifyNote: 'Should summarize earlier steps and keep Step 3 and Step 4.',
    },
    animationKind: 'agent-react',
    animationTitle: 'Checkpoint, Human Approval & Budget Guard Simulator',
    animationCaption: 'Watch an agent pause for human approval on risky tools and enforce stop limits.',
    buildProjectNote: 'Area 03 Project: Research Agent with search & fetch tools, plan, step limit, saved notes memory, and 1 custom MCP server.',
    quiz: [
      {
        id: 'd12-q1',
        prompt: 'What is Human in the Loop (HITL) used for in agents?',
        options: [
          'Making the human type every token manually',
          'Pausing before risky or irreversible actions (payments, deletes, external emails) for human approval',
          'Replacing the database',
          'Compressing embeddings',
        ],
        correctIndex: 1,
        explanation: 'HITL checkpoints prevent costly mistakes by asking a human to confirm or edit high-impact actions.',
        conceptTag: 'Human in the Loop',
      },
      {
        id: 'd12-q2',
        prompt: 'Why save State and Checkpoints after every agent step?',
        options: [
          'So a long-running workflow can pause, survive crashes, resume, or be replayed for debugging',
          'To skip unit tests',
          'To hide errors from logs',
          'To double token prices',
        ],
        correctIndex: 0,
        explanation: 'Checkpoints let agents pause for human input or recover mid-run without losing prior work.',
        conceptTag: 'State and Checkpoints',
      },
      {
        id: 'd12-q3',
        prompt: 'What are Stop Conditions?',
        options: [
          'CSS media queries',
          'Hard limits on steps, dollar budgets, timeouts, and completion checks so an agent cannot loop forever',
          'SQL indexes',
          'Git merge conflicts',
        ],
        correctIndex: 1,
        explanation: 'Bounded loops protect reliability and wallets when tools fail or models get stuck.',
        conceptTag: 'Stop Conditions',
      },
      {
        id: 'd12-q4',
        prompt: 'How does the Orchestrator-Worker pattern work?',
        options: [
          'One agent splits a task, specialist workers run subtasks in parallel, and the lead merges the outputs',
          'All users share one password',
          'Only one tool exists',
          'It disables async calls',
        ],
        correctIndex: 0,
        explanation: 'Parallel worker execution cuts wall-clock latency on wide research or multi-file tasks.',
        conceptTag: 'Orchestrator-Worker Pattern',
      },
      {
        id: 'd12-q5',
        prompt: 'What is Context Compaction?',
        options: [
          'Deleting the repository',
          'Summarizing or trimming old conversation/tool history when context grows too large while keeping critical facts',
          'Raising model temperature',
          'Converting JSON to XML',
        ],
        correctIndex: 1,
        explanation: 'Compaction keeps long agent runs under token limits without losing the current goal and decisions.',
        conceptTag: 'Context Compaction',
      },
      {
        id: 'd12-q6',
        prompt: 'What does Context Engineering focus on?',
        options: [
          'Designing logos',
          'Curating the exact instructions, tools, retrieved data, and history placed in the model’s window at each step',
          'Buying GPUs',
          'Writing Kubernetes YAML only',
        ],
        correctIndex: 1,
        explanation: 'Right-sizing context at every turn raises accuracy and lowers cost far more than prompt tricks alone.',
        conceptTag: 'Context Engineering',
      },
      {
        id: 'd12-q7',
        prompt: 'What is LangGraph?',
        options: [
          'A graph database for social media',
          'A framework for modeling agents as explicit graphs of nodes, branches, loops, and shared state',
          'A CSS charting library',
          'A Postgres extension',
        ],
        correctIndex: 1,
        explanation: 'LangGraph gives explicit control over agent control-flow, state persistence, and cycles.',
        conceptTag: 'LangGraph',
      },
      {
        id: 'd12-q8',
        prompt: 'What does a Multi-agent Handoff do?',
        options: [
          'Restarts the server',
          'Transfers the task and relevant context from a triage/general agent to a specialist agent',
          'Deletes user cookies',
          'Runs quantization',
        ],
        correctIndex: 1,
        explanation: 'Handoffs keep each specialist agent’s instructions and toolset focused and reliable.',
        conceptTag: 'Multi-agent Handoffs',
      },
      {
        id: 'd12-q9',
        prompt: 'What is the A2A (Agent2Agent) Protocol designed for?',
        options: [
          'Discovering and communicating between agents built by different teams or frameworks',
          'Connecting monitors to laptops',
          'Formatting SQL dates',
          'Replacing HTTPS',
        ],
        correctIndex: 0,
        explanation: 'A2A complements MCP: MCP connects agents to tools, while A2A connects agents to other agents.',
        conceptTag: 'A2A Protocol',
      },
      {
        id: 'd12-q10',
        prompt: 'What does OpenAI Agents SDK provide out of the box?',
        options: [
          'SQL table migrations',
          'A lightweight framework with tools, handoffs, guardrails, and tracing',
          'Docker container hosting',
          'CSS themes',
        ],
        correctIndex: 1,
        explanation: 'It focuses on simple primitives—agents, handoffs, guardrails, and built-in trace visibility.',
        conceptTag: 'OpenAI Agents SDK',
      },
    ],
  },
  {
    id: 'day-13-evals-base',
    day: 13,
    phaseId: 'phase-4',
    areaId: 'evals',
    phaseBadge: 'Phase 4 · Evals 01–10',
    title: 'Evals Base (01–10): Golden Datasets, Judges & Faithfulness',
    subtitle: 'Prove your AI works with golden test sets, error analysis, LLM judges, and RAG/Agent scoring.',
    estimatedMinutes: 30,
    conceptIds: [
      'evl-01', 'evl-02', 'evl-03', 'evl-04', 'evl-05',
      'evl-06', 'evl-07', 'evl-08', 'evl-09', 'evl-10',
    ],
    beginnerAnalogy:
      'Shipping an AI app without Evals is like changing brakes on a car without test-driving it. A Golden Dataset is your driving test track, Error Analysis finds which turn you keep failing, and an LLM Judge grades runs against a clear checklist.',
    plainEnglishExplanation: [
      'Start with a **Golden Dataset** (30–100 real inputs + expected properties) and **Error Analysis**: read real failures, group them by root cause, and fix the largest bucket first.',
      'Use **LLM as a Judge** with a clear **Rubric Scoring** guide (or **Pairwise Comparison** between Model A and Model B, which is much more consistent than arbitrary 1–10 scores).',
      'For RAG, measure **Faithfulness** (is every claim backed by retrieved context?), **Answer Relevance** (did it answer what was asked?), and **Context Precision** (how much retrieved context was useful?). For Agents, measure **Tool Call Accuracy** and **Trajectory Evals** (did it take a sensible path, not just get lucky at the end?).',
    ],
    keyTakeaways: [
      'Look at your real failures (Error Analysis) before writing clever prompts—most wins come from fixing the #1 failure mode.',
      'Pairwise comparisons ("A vs B") are usually cleaner and less noisy than 1–10 numeric scales.',
      'Faithfulness catches hallucinations even when the answer sounds fluent and relevant.',
    ],
    commonMistake:
      'Eyeballing 3 cherry-picked examples ("looks good to me!") and deploying prompt changes without running a golden test set.',
    codeExampleTitle: 'Simple Rubric & Faithfulness Eval Runner',
    codeExample: `cases = [
    {"id": "q1", "faithful": True, "relevant": True},
    {"id": "q2", "faithful": False, "relevant": True},
    {"id": "q3", "faithful": True, "relevant": True},
]

passed = sum(1 for c in cases if c["faithful"] and c["relevant"])
print(f"Eval pass rate: {passed}/{len(cases)} ({round(passed / len(cases) * 100)}%)")`,
    codeExampleWalkthrough: [
      'Models each golden test case with explicit binary rubric checks (`faithful`, `relevant`).',
      'Requires both checks to pass before counting the case as passing.',
      'Reports an objective percentage score you can compare across prompt edits.',
    ],
    practice: {
      title: 'Categorize Errors in Error Analysis',
      prompt:
        'Count how many failures belong to `"hallucination"` vs `"retrieval_miss"` in `errors` and print both counts.',
      starterCode: `errors = ["hallucination", "retrieval_miss", "retrieval_miss", "hallucination", "retrieval_miss"]
counts = {"hallucination": 0, "retrieval_miss": 0}

for e in errors:
    if e in counts:
        counts[e] += 1

print("Hallucinations:", counts["hallucination"])
print("Retrieval misses:", counts["retrieval_miss"])`,
      hint: 'Loop through `errors` and increment `counts[e] += 1`.',
      solutionCode: `errors = ["hallucination", "retrieval_miss", "retrieval_miss", "hallucination", "retrieval_miss"]
counts = {"hallucination": 0, "retrieval_miss": 0}

for e in errors:
    if e in counts:
        counts[e] += 1

print("Hallucinations:", counts["hallucination"])
print("Retrieval misses:", counts["retrieval_miss"])`,
      expectedOutputContains: ['Hallucinations: 2', 'Retrieval misses: 3'],
      verifyNote: 'Should show 2 hallucinations and 3 retrieval misses — proving retrieval should be fixed first!',
    },
    animationKind: 'eval-gate',
    animationTitle: 'Golden Dataset & RAG Faithfulness Eval Lab',
    animationCaption: 'Inspect how Faithfulness, Relevance, and Trajectory scores react to prompt/retrieval changes.',
    quiz: [
      {
        id: 'd13-q1',
        prompt: 'What is a Golden Dataset?',
        options: [
          'A random pile of unverified logs',
          'A fixed curated set of representative inputs and expected outputs used to test every change',
          'A pricing table',
          'A CSS color palette',
        ],
        correctIndex: 1,
        explanation: 'A stable golden test set lets you compare every prompt, retrieval, or model tweak apples-to-apples.',
        conceptTag: 'Golden Datasets',
      },
      {
        id: 'd13-q2',
        prompt: 'What is Error Analysis?',
        options: [
          'Hiding stack traces from users',
          'Reading real failed outputs, grouping them by failure category, and fixing the biggest bucket first',
          'Changing models randomly',
          'Deleting tests that fail',
        ],
        correctIndex: 1,
        explanation: 'Systematic error analysis turns vague "it feels off" complaints into concrete engineering priorities.',
        conceptTag: 'Error Analysis',
      },
      {
        id: 'd13-q3',
        prompt: 'What does Faithfulness check in a RAG answer?',
        options: [
          'Whether the answer uses fancy vocabulary',
          'Whether every claim in the answer is actually supported by the retrieved context',
          'Whether the user liked the font',
          'Whether the server responded with HTTP 200',
        ],
        correctIndex: 1,
        explanation: 'An unfaithful answer invents facts not present in the retrieved source chunks (hallucination).',
        conceptTag: 'Faithfulness',
      },
      {
        id: 'd13-q4',
        prompt: 'Why is Pairwise Comparison often better than a 1–10 score for LLM judges?',
        options: [
          'Humans and LLM judges are far more consistent picking "A is better than B" than inventing arbitrary 7 vs 8 ratings',
          'It uses zero tokens',
          'It requires no rubric',
          'It only works for images',
        ],
        correctIndex: 0,
        explanation: 'Relative comparison avoids scale drift and subjective numbering noise.',
        conceptTag: 'Pairwise Comparison',
      },
      {
        id: 'd13-q5',
        prompt: 'What does Answer Relevance measure?',
        options: [
          'Whether the response directly addresses the question the user actually asked',
          'How many tokens the chunk had',
          'How fast Postgres indexed the table',
          'Whether the JSON had indentation',
        ],
        correctIndex: 0,
        explanation: 'An answer can be faithful to retrieved text yet totally dodge the user’s actual question.',
        conceptTag: 'Answer Relevance',
      },
      {
        id: 'd13-q6',
        prompt: 'What does Context Precision evaluate?',
        options: [
          'How much of the retrieved context was genuinely useful rather than noisy filler',
          'The number of CPU cores',
          'Whether HTTPS is enabled',
          'The size of the Docker image',
        ],
        correctIndex: 0,
        explanation: 'Low context precision wastes tokens and increases the chance the LLM gets distracted by irrelevant chunks.',
        conceptTag: 'Context Precision',
      },
      {
        id: 'd13-q7',
        prompt: 'What do Trajectory Evals check for AI Agents?',
        options: [
          'Only the final sentence',
          'The full sequence of reasoning and tool steps the agent took along the way',
          'Only API pricing',
          'Browser screen resolution',
        ],
        correctIndex: 1,
        explanation: 'An agent might guess the right final answer after 12 wasted/wrong tool calls; trajectory evals catch that.',
        conceptTag: 'Trajectory Evals',
      },
      {
        id: 'd13-q8',
        prompt: 'What does Tool Call Accuracy measure?',
        options: [
          'Whether the agent chose the right tool name and valid arguments',
          'How fast CSS animates',
          'Whether SQL is normalized',
          'Whether `.env` exists',
        ],
        correctIndex: 0,
        explanation: 'Tool call accuracy verifies both function selection and schema-compliant arguments.',
        conceptTag: 'Tool Call Accuracy',
      },
      {
        id: 'd13-q9',
        prompt: 'What makes Rubric Scoring effective?',
        options: [
          'Vague instructions like "grade vibes"',
          'Written pass/fail or level criteria across explicit dimensions (correctness, completeness, tone)',
          'Hiding criteria from the judge',
          'Using temperature 1.5 for the judge',
        ],
        correctIndex: 1,
        explanation: 'Clear written criteria anchor the LLM judge so scores align with human expectations.',
        conceptTag: 'Rubric Scoring',
      },
      {
        id: 'd13-q10',
        prompt: 'When using LLM as a Judge, what should you calibrate it against?',
        options: [
          'Random guesses',
          'A sample of human-labeled examples',
          'CSS breakpoints',
          'Git commit timestamps',
        ],
        correctIndex: 1,
        explanation: 'You must verify your automated judge actually agrees with human judgment on real edge cases.',
        conceptTag: 'LLM as a Judge',
      },
    ],
  },
  {
    id: 'day-14-evals-prod',
    day: 14,
    phaseId: 'phase-4',
    areaId: 'evals',
    phaseBadge: 'Phase 4 · Evals 11–20 + Project',
    title: 'Evals Production (11–20): CI Gates, Tracing & P95 Latency',
    subtitle: 'Block bad deploys in CI, trace every step with OpenTelemetry/Langfuse, and close feedback loops.',
    estimatedMinutes: 30,
    conceptIds: [
      'evl-11', 'evl-12', 'evl-13', 'evl-14', 'evl-15',
      'evl-16', 'evl-17', 'evl-18', 'evl-19', 'evl-20',
    ],
    beginnerAnalogy:
      'Regression Evals in CI are like an airport security scanner before boarding: if a prompt change drops your pass rate below 85%, the deploy is blocked automatically. P95 Latency measures the slowest 5% of passengers—averages hide long lines!',
    plainEnglishExplanation: [
      '**Regression Evals in CI** run your golden suite on every Pull Request and block merging if quality drops. Combine this with **Human Labeling** (to verify your judges), **Synthetic Test Data** (LLM-generated edge cases reviewed by humans), and **A/B Testing Prompts** on real traffic.',
      '**Tracing** records every prompt, retrieval hit, tool call, latency, and token cost per request. **Langfuse** (open-source LLM observability) and **OpenTelemetry for LLMs** keep traces portable across tools.',
      'Track **P95 Latency** (95% of requests finish faster than this—revealing tail slowdowns an average hides), **Cost per Request**, and **User Feedback Loops** (thumbs up/down feeding new edge cases straight back into your golden dataset).',
    ],
    keyTakeaways: [
      'Never rely on average latency—track P95 so slow outliers don’t ruin user experience.',
      'Every user thumbs-down or bug report is future gold for your regression dataset.',
      'Build Area 04 Project: Add 50 golden questions to your RAG app, an LLM judge, Langfuse tracing, and a failing CI gate.',
    ],
    commonMistake:
      'Generating synthetic test cases with an LLM and never reviewing them—leaving noisy or wrong ground-truth labels in CI.',
    codeExampleTitle: 'CI Eval Gate & P95 Latency Calculator',
    codeExample: `def ci_gate(pass_rate, threshold=0.85):
    if pass_rate < threshold:
        return f"BLOCK DEPLOY ({pass_rate} < {threshold})"
    return f"PASS DEPLOY ({pass_rate} >= {threshold})"

latencies = sorted([180, 210, 220, 240, 250, 260, 290, 310, 420, 1450])
p95_index = int(len(latencies) * 0.95) - 1
print("P95 Latency (ms):", latencies[p95_index])
print(ci_gate(0.88))`,
    codeExampleWalkthrough: [
      'Sorts observed request latencies to find the 95th percentile (`1450 ms`, even though most calls take ~250 ms).',
      'Runs `ci_gate` against an 85% threshold to decide whether deployment may proceed.',
    ],
    practice: {
      title: 'Implement a Regression Eval CI Gate',
      prompt:
        'Write `should_deploy(baseline, candidate, max_drop=0.03)` that blocks deploy if `candidate < baseline - max_drop` (printing `"FAIL: regression detected"`) and passes otherwise (`"PASS: safe to ship"`).',
      starterCode: `def should_deploy(baseline, candidate, max_drop=0.03):
    if candidate < baseline - max_drop:
        return "FAIL: regression detected"
    return "PASS: safe to ship"

print("PR #1:", should_deploy(0.90, 0.82))
print("PR #2:", should_deploy(0.90, 0.89))`,
      hint: 'Compare `candidate < baseline - max_drop`.',
      solutionCode: `def should_deploy(baseline, candidate, max_drop=0.03):
    if candidate < baseline - max_drop:
        return "FAIL: regression detected"
    return "PASS: safe to ship"

print("PR #1:", should_deploy(0.90, 0.82))
print("PR #2:", should_deploy(0.90, 0.89))`,
      expectedOutputContains: ['PR #1: FAIL: regression detected', 'PR #2: PASS: safe to ship'],
      verifyNote: 'PR #1 drops by 0.08 (FAIL) while PR #2 drops by only 0.01 (PASS).',
    },
    animationKind: 'eval-gate',
    animationTitle: 'CI Regression Gate & P95 Tail Latency Simulator',
    animationCaption: 'Test prompt candidates against your golden threshold and observe P95 vs average latency.',
    buildProjectNote: 'Area 04 Project: 50 golden questions on your RAG app + LLM judge + Langfuse tracing + CI gate.',
    quiz: [
      {
        id: 'd14-q1',
        prompt: 'What does a Regression Eval Gate in CI do?',
        options: [
          'Formats CSS files',
          'Automatically runs evals on every prompt/code change and blocks deploy if scores drop below threshold',
          'Deletes old logs',
          'Replaces Postgres with SQLite',
        ],
        correctIndex: 1,
        explanation: 'CI eval gates catch silent quality drops before broken prompts reach production users.',
        conceptTag: 'Regression Evals in CI',
      },
      {
        id: 'd14-q2',
        prompt: 'Why track P95 Latency instead of only Average Latency?',
        options: [
          'Average hides slow tail spikes (e.g., 5% of users waiting 10+ seconds)',
          'Average is illegal in Python',
          'P95 is always lower than average',
          'P95 measures token price',
        ],
        correctIndex: 0,
        explanation: 'A few huge outliers barely shift the mean, yet P95 exposes what your slowest 5% of requests experience.',
        conceptTag: 'P95 Latency',
      },
      {
        id: 'd14-q3',
        prompt: 'What is Tracing in an AI app?',
        options: [
          'Drawing SVGs',
          'Recording every step of a request (prompts, retrieved chunks, tool calls, timings, tokens) for debugging',
          'Deleting user accounts',
          'Creating Git branches',
        ],
        correctIndex: 1,
        explanation: 'Traces let you pinpoint whether a bad answer came from retrieval, a prompt bug, or a failing tool.',
        conceptTag: 'Tracing',
      },
      {
        id: 'd14-q4',
        prompt: 'What is Langfuse?',
        options: [
          'A CSS animation engine',
          'An open-source LLM observability platform for traces, prompt management, evals, and cost tracking',
          'A Linux kernel driver',
          'A vector index algorithm',
        ],
        correctIndex: 1,
        explanation: 'Langfuse captures structured LLM traces, token costs, and evaluation scores across workflows.',
        conceptTag: 'Langfuse',
      },
      {
        id: 'd14-q5',
        prompt: 'Why is Human Labeling still required even when you use an LLM Judge?',
        options: [
          'Human-graded samples serve as ground truth to validate and calibrate your LLM judge',
          'LLMs cannot read JSON',
          'It replaces CI/CD',
          'It speeds up GPUs',
        ],
        correctIndex: 0,
        explanation: 'Without human calibration, an LLM judge can agree with itself while drifting away from real user quality.',
        conceptTag: 'Human Labeling',
      },
      {
        id: 'd14-q6',
        prompt: 'How should Synthetic Test Data be handled?',
        options: [
          'Trusted blindly with zero review',
          'Generated by an LLM to cover diverse edge cases, then reviewed and curated by humans',
          'Deleted immediately',
          'Used only for styling',
        ],
        correctIndex: 1,
        explanation: 'LLMs are great at brainstorming tricky scenarios, but humans must verify expected labels.',
        conceptTag: 'Synthetic Test Data',
      },
      {
        id: 'd14-q7',
        prompt: 'What does OpenTelemetry for LLMs provide?',
        options: [
          'Vendor-neutral tracing standards and conventions so LLM traces work across observability tools',
          'A proprietary closed model',
          'A SQL database',
          'A Python package manager',
        ],
        correctIndex: 0,
        explanation: 'OpenTelemetry GenAI conventions avoid vendor lock-in for telemetry and traces.',
        conceptTag: 'OpenTelemetry for LLMs',
      },
      {
        id: 'd14-q8',
        prompt: 'What closes a User Feedback Loop?',
        options: [
          'Ignoring bug reports',
          'Routing thumbs-up/down ratings and user corrections back into your golden eval dataset',
          'Disabling logging',
          'Increasing temperature',
        ],
        correctIndex: 1,
        explanation: 'Real production mistakes become permanent regression tests so the same bug never returns.',
        conceptTag: 'User Feedback Loops',
      },
      {
        id: 'd14-q9',
        prompt: 'How do you calculate Cost per Request?',
        options: [
          'Total token + infrastructure spend divided by total requests for that feature',
          'Only count output characters',
          'Multiply P95 latency by 10',
          'Count GitHub stars',
        ],
        correctIndex: 0,
        explanation: 'Tracking unit economics per feature reveals which endpoints drive your AI bill.',
        conceptTag: 'Cost per Request',
      },
      {
        id: 'd14-q10',
        prompt: 'What does A/B Testing Prompts do?',
        options: [
          'Splits real traffic between two prompt versions and compares live metrics',
          'Deletes variant B before running',
          'Quantizes weights to 2 bits',
          'Creates database backups',
        ],
        correctIndex: 0,
        explanation: 'Controlled live experiments confirm offline eval wins translate into real user satisfaction.',
        conceptTag: 'A/B Testing Prompts',
      },
    ],
  },
];
