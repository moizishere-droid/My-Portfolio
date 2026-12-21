export const projects = [
  {
    id: 'loan-risk',
    number: '01',
    category: 'Classical ML',
    title: 'Loan Risk Assessment System',
    problem:
      'Assess default risk, estimate interest rates, and explain the factors behind each prediction.',
    approach:
      'Use grouped holdout evaluation, training-only preprocessing, validation-selected models, and ONNX inference with SHAP explanations.',
    outcome:
      'On 4,865 held-out loans: F1 0.8375, ROC-AUC 0.9498, and accuracy 93.44%. Interest-rate R² was 0.9070 on 4,401 records (RMSE 0.9746 percentage points). The new-applicant chain achieved F1 0.8428 and ROC-AUC 0.9485. Five-bin ECE was 2.50 percentage points; Brier score was 0.0553. GMM silhouette 0.2336 indicates overlapping groups.',
    screenshot: 'images/projects/loan-risk.jpg',
    screenshotWidth: 1366,
    screenshotHeight: 551,
    screenshotAlt:
      'Loan Risk Assessment home page with an account-free workspace and illustrative assessment overview.',
    workflow:
      'Clean 32,581 rows to 32,408; group matching profiles into a shared 70/15/15 split; fit preprocessing on training only; select LightGBM, Random Forest and GMM models on validation; evaluate the held-out classifier, regression and predicted-rate workflow. Verify ONNX parity and deploy with Docker and GitHub Actions CI/CD. On-demand Evidently reports compare workspace inputs against the training reference; calibration uses labelled held-out records.',
    description:
      'Explainable default-risk, interest-rate and borrower-profile predictions with three ONNX models and native-estimator SHAP explanations. The public, account-free workspace supports new and existing loan assessments, applicant records, assessment history, and model monitoring. PostgreSQL preserves earlier records and isolates demo assessments by browser session. Evidently detects input drift (not live performance); the calibration dashboard reports held-out probability reliability. The 0.60 threshold is illustrative, and a loan grade must be preassigned.',
    status: 'Live on HF Spaces',
    tags: [
      'LightGBM',
      'Random Forest',
      'GMM',
      'ONNX Runtime',
      'SHAP',
      'Evidently AI',
      'FastAPI',
      'Streamlit',
      'PostgreSQL',
      'Docker',
      'GitHub Actions',
      'Hugging Face Spaces',
    ],
    metrics: [
      { value: 'F1 0.8375', label: 'Default classification' },
      { value: 'AUC 0.9498', label: 'Default ROC-AUC' },
      { value: 'R² 0.9070', label: 'Interest-rate regression' },
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/moizishere-droid/loan-risk-system' },
      { label: 'Live Demo', href: 'https://abdulmoiz123-loan-risk-app.hf.space' },
      { label: 'Models', href: 'https://huggingface.co/Abdulmoiz123/loan-risk-models' },
    ],
    practiceTitle: '',
    practice: [],
  },
  {
    id: 'codementor',
    number: '02',
    category: 'LLM Fine-tuning',
    title: 'CodeMentor-LLM',
    problem:
      'Adapt a compact instruction model for coding assistance and evaluate against a prompt-only baseline.',
    approach:
      'Train assistant-only 4-bit QLoRA SFT on balanced code data, select checkpoint 500, then apply DPO to authored chosen/rejected pairs and compare matched functional tasks.',
    outcome:
      'SFT reduced perplexity from 2.42 to 2.07 on 1,000 held-out examples. DPO scored 91.67% preference accuracy on 60 authored validation pairs. On eight matched code tasks, V1 SFT/DPO each passed 2/8, V2 SFT/DPO each passed 4/8, and prompt-only passed 6/8. DPO was selected to demonstrate the fine-tuning pipeline, not superior coding accuracy. Two warm direct-proxy requests began streaming in 1.36–2.59 s; these are observations, not an SLA.',
    screenshot: 'images/projects/codementor.png',
    screenshotWidth: 1366,
    screenshotHeight: 768,
    screenshotAlt:
      'CodeMentor LLM V2 account-free home page with Home, Chat and Requests navigation.',
    workflow:
      'Combine Glaive Code Assistant and NVIDIA OpenCodeInstruct into 10,000 balanced examples (8,000 train, 1,000 validation, 1,000 test). Train rank-16, alpha-32 NF4 QLoRA with BF16 compute for two SFT epochs on Modal A10G; select checkpoint 500. Train DPO for one epoch on 240 preference pairs, with 60 for validation. Package the pinned adapter, test matched functional tasks, and serve streaming requests with GPU memory snapshots and GitHub Actions checks.',
    description:
      'V2 coding assistant based on Llama 3.2 3B Instruct with a pinned DPO adapter loaded onto its 4-bit NF4 base. FastAPI and Streamlit provide an account-free workspace with Home, Chat and Requests, browser-local saved conversations and stars, and dynamic token-budgeted conversation history. The serving context is 4,096 tokens (up to 3,072 input and 1,024 output). A snapshot-optimized Modal A10G service streams real generated text through a Hugging Face Docker Space. No RAG or cross-device history.',
    status: 'Live on HF Spaces',
    tags: [
      'Llama 3.2 3B',
      'QLoRA',
      'SFT',
      'DPO',
      'NF4',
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
      { value: '2.42 → 2.07', label: 'Held-out SFT perplexity' },
      { value: '91.67%', label: 'DPO preference accuracy · 60 pairs' },
      { value: '1.36–2.59 s', label: 'Warm first text · 2 requests' },
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/moizishere-droid/CodeMentor-LLM' },
      { label: 'Live Demo', href: 'https://abdulmoiz123-codementor-llm-combined.hf.space' },
      {
        label: 'V2 Release',
        href: 'https://github.com/moizishere-droid/CodeMentor-LLM/blob/main/backend/src/model_release.json',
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
    problem:
      'Retrieve traceable medical evidence while keeping personal research documents isolated to their chat.',
    approach:
      'Fuse dense and BM25 search with reciprocal rank fusion, rerank 20 candidates to five evidence chunks using a CPU ONNX cross-encoder, and enrich with source-supported Neo4j relationships.',
    outcome:
      'On 120 source-linked questions (40 each from PubMed, WHO and openFDA), exact-gold Recall@5 was 86.67% and MRR@5 was 0.751. Same-model LLM-judge mean reference agreement was 93.75%, faithfulness 99.58%, relevance 94.58%, and citation support 93.33%. Citation-index validity was 100%, not proof of claim support. The benchmark is not an independent clinical accuracy assessment. Warm ONNX reranking took 1.58–1.94 s across three samples; hosted total latency varies.',
    screenshot: 'images/projects/medrag.jpg',
    screenshotWidth: 1366,
    screenshotHeight: 768,
    screenshotAlt:
      'MedRAG authenticated research workspace with a chat sidebar, research question composer, and PDF attachment control.',
    workflow:
      'Collect and deduplicate PubMed abstracts, openFDA labels and WHO documents; create source-aware chunks and dense/sparse Qdrant indexes; fuse results with RRF and rerank 20 candidates to five using FP32 ONNX. Overlap retrieval and graph lookup, stream cited answers, and save completed conversations atomically. Verify a 120-question benchmark, email confirmation, chat isolation, PDF upload scope and persistent storage before CI/CD deployment.',
    description:
      'Educational, multilingual medical evidence assistant with citations from 22,696 indexed chunks. Combines hybrid retrieval, cross-encoder reranking and a drug knowledge graph. FastAPI and Streamlit provide real answer streaming, saved private chats and chat-scoped PDF uploads. New users verify their email and are signed in automatically on confirmation; existing accounts remain compatible. Deployed on Modal with PostgreSQL persistence, Docker and guarded GitHub Actions CI/CD. Not clinically validated or a substitute for medical care.',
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
      'SMTP',
      'Modal',
      'Docker',
      'GitHub Actions',
    ],
    metrics: [
      { value: '22,696', label: 'Indexed text chunks' },
      { value: '86.67%', label: 'Gold Recall@5 · 120 questions' },
      { value: '93.75%', label: 'LLM-judged reference agreement' },
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/moizishere-droid/medrag' },
      { label: 'Live Demo', href: 'https://moizishere-droid--medrag.modal.run/' },
      {
        label: 'Evaluation',
        href: 'https://github.com/moizishere-droid/medrag/blob/main/docs/evaluation/quality_evaluation.md',
      },
    ],
    practiceTitle: '',
    practice: [],
  },
];

export const skills = [
  {
    title: 'Classical ML',
    items: [
      'Python',
      'Pandas / NumPy',
      'scikit-learn',
      'LightGBM',
      'Random Forest',
      'Gaussian Mixture Models',
      'Optuna',
    ],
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
    items: [
      'Transformers',
      'QLoRA / PEFT',
      'Supervised Fine-tuning (SFT)',
      'Direct Preference Optimization (DPO)',
      'NF4 Quantization',
      'Token-budgeted History',
      'W&B Tracking',
    ],
    projectIds: ['codementor'],
  },
  {
    title: 'Retrieval Systems',
    items: ['Qdrant', 'BM25 / Hybrid Retrieval', 'Reranking', 'Neo4j'],
    projectIds: ['medrag'],
  },
  {
    title: 'Backend & Deployment',
    items: [
      'SQL',
      'FastAPI',
      'Streamlit',
      'Docker',
      'PostgreSQL (Neon)',
      'SQLite',
      'Git',
      'GitHub Actions CI/CD',
      'Hugging Face Spaces',
      'Modal',
      'SMTP Email Verification',
    ],
    projectIds: ['loan-risk', 'codementor', 'medrag'],
  },
  {
    title: 'Evaluation & Inference',
    items: [
      'F1 / ROC AUC',
      'Regression Evaluation',
      'SHAP Explainability',
      'ONNX Runtime',
      'Evidently AI / Data Drift',
      'Probability Calibration',
      'Executable Code Evaluation',
      'Perplexity / Preference Accuracy',
      'Recall@5 / MRR',
      'LLM-judged RAG Evaluation',
      'pytest',
      'Latency Benchmarking',
    ],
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
    'Explainable credit-risk, interest-rate and borrower-profile predictions with ONNX inference, an account-free assessment workspace, Evidently input drift monitoring and probability calibration.',
  codementor:
    'V2 QLoRA SFT + DPO coding assistant with 8,000 training examples, 240 preference training pairs, browser-local chat history, a 4,096-token context and snapshot-optimized GPU streaming.',
  medrag:
    'Retrieves evidence from 22,696 indexed medical chunks with hybrid search and ONNX reranking. Evaluated on 120 source-linked questions; supports verified accounts, private chats and chat-scoped PDFs.',
};

export const email = 'abdulmoiz.aiml.dev@gmail.com';

export const socials = [
  { label: 'GitHub', href: 'https://github.com/moizishere-droid' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abdul-moiz-a70678265/' },
  { label: 'HuggingFace', href: 'https://huggingface.co/Abdulmoiz123' },
];
