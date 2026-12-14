export const projects = [
  {
    "id": "loan-risk",
    "number": "01",
    "category": "Classical ML",
    "title": "Loan Risk Assessment System",
    "problem": "Assess default risk and explain the factors behind each prediction.",
    "approach": "Use shared profile-group splits, training-only preprocessing, and validation-selected LightGBM, Random Forest, and GMM models.",
    "outcome": "Held-out default F1 0.8375, ROC-AUC 0.9498 and accuracy 93.44% on 4,865 records. The complete new-applicant workflow scored F1 0.8428 and ROC-AUC 0.9485 on 4,401 records using predicted rates. Rate R² 0.9070 and RMSE 0.9746 percentage points; the rate model requires a preassigned loan grade. Cluster silhouette 0.2336 indicates overlapping groups.",
    "screenshot": "images/projects/loan-risk.png",
    "screenshotAlt": "Loan Risk Assessment application preview with an illustrative assessment.",
    "workflow": "Clean 32,581 rows to 32,408; split matching profiles together into shared 70/15/15 partitions; fit transformations on training only; select models on validation; evaluate held-out records and the predicted-rate workflow; verify ONNX parity; deploy a Docker Space with Streamlit, private FastAPI and PostgreSQL. Assessments and explanations are saved atomically.",
    "description": "An explainable loan assessment application with three ONNX inference models and SHAP explanations from native tree estimators. New applicants receive an estimated rate before default scoring; existing loans use their assigned rate. Authenticated staff can review read-only applicant profiles and assessment histories across staff accounts within one bank deployment. PostgreSQL stores assessments, explanations and lookup audit records. The 0.60 threshold produces an illustrative decision requiring independent lending-policy validation.",
    "status": "Live on HF Spaces",
    "tags": [
      "LightGBM",
      "Random Forest",
      "GMM",
      "ONNX Runtime",
      "SHAP",
      "FastAPI",
      "Streamlit",
      "PostgreSQL",
      "Docker",
      "HuggingFace Spaces"
    ],
    "metrics": [
      {
        "value": "F1 0.8375",
        "label": "Default classification"
      },
      {
        "value": "AUC 0.9498",
        "label": "Default ROC-AUC"
      },
      {
        "value": "R² 0.9070",
        "label": "Interest-rate regression"
      }
    ],
    "links": [
      {
        "label": "GitHub",
        "href": "https://github.com/moizishere-droid/loan-risk-system"
      },
      {
        "label": "Live Demo",
        "href": "https://abdulmoiz123-loan-risk-app.hf.space"
      },
      {
        "label": "Models",
        "href": "https://huggingface.co/Abdulmoiz123/loan-risk-models"
      }
    ],
    "practiceTitle": "",
    "practice": []
  },
  {
    id: 'codementor',
    number: '02',
    category: 'LLM Fine-tuning',
    title: 'CodeMentor-LLM',
    problem: 'Adapt a small instruction model for coding assistance and evaluate generated code with executable tests.',
    approach: 'Train assistant-only QLoRA SFT, select epoch 2, construct executable-test-based preferences for DPO, and evaluate generated code with functional benchmarks.',
    outcome: 'The merged NF4 model passed 10/10 debugging, 6/6 translation and 4/4 JavaScript smoke tests. Live warm requests averaged 2.94 s (10 requests); 92 local application tests passed.',
    screenshot: 'images/projects/codementor.png',
    screenshotAlt: 'Code Mentor LLM sign-in page with coding workspace introduction and account form.',
    workflow:
      'Clean 20,022 records to 19,024; split into 15,219 train, 1,902 validation and 1,903 test examples. Train assistant-only SFT for three epochs on Modal A10G, select epoch 2 (validation loss 0.5491), then train DPO on 133 of 166 verified preference pairs with 33 held out for validation. Merge in BF16, serve with NF4 quantization and evaluate executable coding tasks and hosted application behavior.',
    description:
      'Coding assistant adapted from Llama-3.2-3B-Instruct using QLoRA SFT and executable-test-based DPO preferences. A combined FastAPI/Streamlit Hugging Face Space serves streamed responses through the merged NF4 model on Modal A10G. Authenticated users can continue multi-turn chats, resume earlier conversations and view private grouped history.',
    status: 'Live on HF Spaces',
    tags: [
      'Llama-3.2-3B',
      'QLoRA',
      'SFT',
      'DPO',
      'NF4',
      'HumanEval',
      'PEFT',
      'W&B',
      'Modal',
      'FastAPI',
      'Streamlit',
      'SQLite',
      'Docker',
      'GitHub Actions',
    ],
    metrics: [
      {
        value: '10/10',
        label: 'Merged model debugging tests',
      },
      {
        value: '2.94 s',
        label: 'Mean warm response · 10 requests',
      },
      {
        value: '92 tests',
        label: 'Automated checks',
      },
    ],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/moizishere-droid/CodeMentor-LLM',
      },
      {
        label: 'Live Demo',
        href: 'https://abdulmoiz123-codementor-llm-combined.hf.space',
      },
      {
        label: 'Model',
        href: 'https://huggingface.co/Abdulmoiz123/codementor-llm-merged',
      },
    ],
    practiceTitle: '',
    practice: [],
  },
  {
    id: 'medrag',
    number: '03',
    category: 'RAG Systems',
    title: 'MedRAG',
    problem: 'Retrieve traceable medical evidence while keeping private documents isolated to their chat.',
    approach:
      'Fuse dense and BM25 search with reciprocal rank fusion, rerank candidates with a CPU ONNX cross-encoder, and supplement passages with source-supported Neo4j relationships.',
    outcome:
      'Deployed on Modal with real answer streaming and 22,696 curated text chunks. Verified 458 Python tests with 90.22% statement coverage, plus hosted checks of citations, history and chat-scoped PDF isolation. Software verification does not establish clinical accuracy or a fixed response-time guarantee.',
    screenshot: 'images/projects/medrag.png',
    screenshotAlt: 'MedRAG research landing page with a medical question and source-connected chat workspace.',
    workflow:
      'Collect and deduplicate PubMed abstracts, OpenFDA labels and WHO documents; create source-aware chunks and dense/sparse indexes; retrieve 20 fused candidates and rerank to five passages; stream a cited answer and atomically save the completed conversation. Validate ownership, upload publication and failure handling before deployment. Uses pretrained models without medical model fine-tuning.',
    description:
      'An educational medical evidence assistant with multilingual answers and numbered citations across PubMed, WHO and OpenFDA. Combines hybrid retrieval, cross-encoder reranking and a label-derived drug knowledge graph. FastAPI and Streamlit provide authenticated saved chats, chat-scoped PDF uploads, verified source figures and tables, and real incremental answer streaming. Deployed on Modal with PostgreSQL persistence and Docker support for local use; not clinically validated.',
    status: 'Live on Modal',
    tags: [
      'Hybrid Retrieval',
      'Qdrant / BM25',
      'Cross-encoder',
      'Neo4j',
      'ONNX Runtime',
      'FastAPI',
      'Streamlit',
      'PostgreSQL',
      'Modal',
      'Docker',
    ],
    metrics: [
      { value: '22,696', label: 'Curated text chunks' },
      { value: '458 tests', label: 'Python verification' },
      { value: '90.22%', label: 'Statement coverage' },
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/moizishere-droid/medrag' },
      { label: 'Live Demo', href: 'https://moizishere-droid--medrag.modal.run/' },
    ],
    practiceTitle: '',
    practice: [],
  },
];

export const skills = [
  {
    title: 'Classical ML',
    items: ['Python', 'Pandas / NumPy', 'scikit-learn', 'LightGBM', 'Random Forest', 'Gaussian Mixture Models', 'Optuna'],
    projectIds: ['loan-risk'],
  },
  {
    title: 'Deep Learning Foundations',
    items: ['CNNs', 'Transfer Learning', 'Data Augmentation', 'TensorFlow / PyTorch'],
    note: 'Academic work includes PyTorch AOD-Net image dehazing, with 17.93 dB PSNR and 0.737 SSIM on five held-out O-HAZE scenes.',
    projectIds: [],
  },
  {
    title: 'LLMs & Fine-tuning',
    items: ['Transformers', 'QLoRA / PEFT', 'Supervised Fine-tuning (SFT)', 'Direct Preference Optimization (DPO)', 'NF4 Quantization', 'W&B Tracking'],
    projectIds: ['codementor'],
  },
  {
    title: 'Retrieval Systems',
    items: ['Qdrant', 'BM25 / Hybrid Retrieval', 'Reranking', 'Neo4j'],
    projectIds: ['medrag'],
  },
  {
    title: 'Backend & Deployment',
    items: ['SQL', 'FastAPI', 'Streamlit', 'Docker', 'PostgreSQL (Neon)', 'SQLite', 'Git', 'GitHub Actions CI/CD', 'Hugging Face Spaces', 'Modal'],
    projectIds: ['loan-risk', 'codementor', 'medrag'],
  },
  {
    title: 'Evaluation & Inference',
    items: ['F1 / ROC AUC', 'Regression Evaluation', 'SHAP Explainability', 'ONNX Runtime', 'HumanEval', 'Executable Code Evaluation', 'RAGAS', 'pytest', 'Retrieval Latency Benchmarking'],
    projectIds: ['loan-risk', 'codementor', 'medrag'],
  },
];
export const education = [
  {
    date: '2022 — Present',
    title: 'BS Software Engineering',
    completion: 'Expected graduation: 2027',
    organization: 'UBIT · University of Karachi',
    description:
      'Final year · Expected graduation: 2027 · CGPA 3.30/4.00 · Coursework: Software Engineering, Distributed Systems, Simulation & Modelling, AI/ML, Computerised Accounting. Senior capstone: skin disease classification and segmentation (CNNs + segmentation architectures on dermatology dataset).',
  },
  {
    date: 'Ongoing',
    title: 'Self-directed AI/ML Research',
    organization: 'Independent',
    description:
      'Independent study in classical ML, deep learning, LLM fine-tuning, and RAG, with ongoing exploration of agentic AI. My workflow moves from notebook experiments to evaluation, documented APIs, testing, and deployment.',
  },
];

export const projectSummaries = {
  'loan-risk':
    'Explainable default-risk, rate and borrower-profile predictions with grouped holdout evaluation, ONNX inference, authenticated staff assessment history and audited lookups.',
  codementor:
    'A QLoRA SFT and DPO coding assistant trained on 15,219 SFT examples and 133 verified training preference pairs. Functional code evaluation, NF4 inference on Modal and private multi-turn chats.',
  medrag:
    'Searches 22,696 medical text chunks with hybrid retrieval and reranking. Streams cited, multilingual answers with saved chats and private PDF uploads. Deployed on Modal; an educational demo.',
};

export const email = 'abdulmoiz.aiml.dev@gmail.com';

export const socials = [
  { label: 'GitHub', href: 'https://github.com/moizishere-droid' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abdul-moiz-a70678265/' },
  { label: 'HuggingFace', href: 'https://huggingface.co/Abdulmoiz123' },
];
