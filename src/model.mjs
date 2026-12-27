export const email = 'dlaskar1703@gmail.com'
export const github = 'https://github.com/DristiLaskar'
export const linkedin = 'https://www.linkedin.com/in/dristi-laskar-7ab41728a'
export const resume = './Dristi_Laskar_CV.pdf'
export const report = './IIT_Guwahati_Research_Report.pdf'
export const accuracy = [
  [
    'Signal features',
    93.75,
    'We ranked statistical and spectral features with ANOVA and used a distance-weighted k-nearest neighbors classifier. Adding spectral features improved accuracy from about 89% to 93.75%.',
  ],
  [
    'Transfer learning',
    96.25,
    'We converted each 7,601-sample vibration window into a Gramian angular field. Of four CNNs tested under six configurations, ResNet50 and DenseNet121 tied on moderately augmented GADF images.',
  ],
  [
    'CBAM attention',
    97.5,
    'We added channel and spatial attention to DenseNet121. On the 80 held-out samples, it classified 78 correctly. The ViT-B/16 comparison using GASF images reached 96.25%.',
  ],
  [
    'Pruning + INT8',
    98.75,
    'After 30% magnitude pruning, test accuracy reached 98.75%. Dynamic-range INT8 quantization preserved that result and reduced the model from 27.88 MB to 7.34 MB. Hardware latency and energy tests remain future work.',
  ],
]
export const coverage = [
  [50, 135.5, 110],
  [75, 330.5, 236],
  [90, 770.5, 589],
  [95, 1206, 944.5],
  [100, 6321.5, 3133.5],
]
export const projects = [
  {
    name: 'AI Risk Manager',
    type: 'Predictive ML',
    tools: ['Python', 'FastAPI', 'React', 'scikit-learn', 'pandas', 'TF-IDF'],
    repo: github + '/AI_RISK_MANAGER',
    intro:
      'Which clients are likely to stop paying in the next 90 days, and how much revenue is at stake?',
    detail:
      'I built a payment analysis platform that uses snapshots taken every two weeks. Each snapshot uses only the payment history available at that point. A 90-day gap separates training and evaluation windows to keep future labels out of the training data.',
    result:
      'A 150-tree random forest scored 0.76 ROC AUC against a 0.55 overdue-ratio baseline. The app also forecasts three months of cash flow and uses TF-IDF retrieval with Groq or Gemini to answer questions with citations.',
  },
  {
    name: 'CodeAtlas',
    type: 'GraphRAG',
    tools: ['Ollama', 'LangGraph', 'ChromaDB', 'NetworkX', 'FastAPI', 'React', 'Docker'],
    repo: github + '/CodeAtlas_AI',
    intro:
      'Ask a question about a repository and trace the answer back to the exact files and lines.',
    detail:
      'I built a local code assistant that splits Python at syntax boundaries, uses patterns for JavaScript and TypeScript, and maps calls with NetworkX. It searches ChromaDB and BM25 in parallel, then merges the rankings with reciprocal rank fusion.',
    result:
      'Ollama runs inference locally. The React interface streams replies from FastAPI over server-sent events. In agent mode, LangGraph can search again or read a specific file for context.',
  },
  {
    name: 'ML-Guided Verification',
    type: 'RISC-V-style core',
    tools: ['Verilog-2001', 'Python', 'Decision trees', 'Icarus Verilog'],
    intro:
      'Can a decision tree help a processor testbench exercise rare combinations of instructions and hazards?',
    detail:
      'This five-stage, 16-bit teaching core uses a custom instruction set. A reference model and scoreboard check each retired instruction. A decision tree trained on simulation traces adjusts the random program generator to target rarely exercised behavior.',
    result:
      'Across 30 held-out seeds per mode, guided tests reached all 65 legal coverage bins in 30 runs versus 29 for random tests. The median speedup at full coverage was 2.02×. Training took about 198,000 simulation cycles, so the benefit depends on repeated use.',
  },
]
export const skills = [
  ['Programming', ['C++', 'Python', 'SQL', 'Verilog-2001']],
  [
    'AI & machine learning',
    ['scikit-learn', 'CNNs', 'Transfer learning', 'RAG', 'LangChain', 'LangGraph', 'Vector search'],
  ],
  [
    'Electronics & signals',
    [
      'Digital signal processing',
      'Spectral analysis',
      'Hilbert envelopes',
      'Computer architecture',
      'Pipelining',
      'Functional coverage',
    ],
  ],
  [
    'Frameworks & APIs',
    ['React', 'FastAPI', 'WebSockets', 'Node.js', 'Express.js', 'Tailwind CSS'],
  ],
  ['Databases & tools', ['MySQL', 'MongoDB', 'ChromaDB', 'GitHub', 'VS Code', 'Jupyter', 'Docker']],
  ['Computer science', ['Data structures & algorithms', 'OOP', 'DBMS', 'Operating systems']],
]
export function compose(name, from, message) {
  return (
    'mailto:' +
    email +
    '?subject=' +
    encodeURIComponent('Portfolio inquiry from ' + name.trim()) +
    '&body=' +
    encodeURIComponent(message.trim() + '\n\n' + name.trim() + '\n' + from.trim())
  )
}
export const atRisk = (monthly, retained) => Math.max(0, monthly * 12 - retained)

// Demonstrated applications only. There are no inferred proficiency scores.
export const appliedSkills = {
  'All skills': null,
  'Motor research': [
    'CNNs',
    'Transfer learning',
    'Digital signal processing',
    'Spectral analysis',
    'Hilbert envelopes',
  ],
  'AI Risk Manager': ['Python', 'scikit-learn', 'RAG', 'React', 'FastAPI'],
  CodeAtlas: [
    'Python',
    'RAG',
    'LangGraph',
    'Vector search',
    'React',
    'FastAPI',
    'Tailwind CSS',
    'ChromaDB',
    'Docker',
  ],
  'Hardware verification': [
    'Python',
    'Verilog-2001',
    'Computer architecture',
    'Pipelining',
    'Functional coverage',
  ],
}
