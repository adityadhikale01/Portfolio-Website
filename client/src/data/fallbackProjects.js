export const fallbackProjects = [
  {
    _id: 'mock-proj-1',
    title: 'DevMetrics — Developer Activity Analytics',
    slug: 'devmetrics-analytics',
    tagline: 'A centralized dashboard tracking repository contributions, code churn, and pipeline health.',
    description: 'DevMetrics is a full-stack engineering metrics platform that integrates with GitHub and CI/CD pipelines to visualize pull request cycle times, deployment frequency, and test stability over time.',
    problemSolved: 'Software teams often lack unified visibility into bottlenecks across pull request reviews and CI build pipelines without paying for expensive enterprise tooling.',
    features: [
      'Automated GitHub Webhook ingestion and webhook signature verification',
      'Interactive time-series charts for PR review velocity and build durations',
      'Team-level activity heatmaps and customizable milestone goals',
      'Role-based access control and dark-mode first UI'
    ],
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Recharts'],
    architecture: 'Client-server architecture with Express REST API processing webhooks asynchronously, storing normalized event aggregates in MongoDB, and serving aggregated views to a Vite React client.',
    challenges: 'Handling high-frequency webhook bursts without dropping events, resolved by adding queue buffering and batching database upserts.',
    githubUrl: 'https://github.com/example/devmetrics',
    liveDemoUrl: 'https://devmetrics.example.com',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    category: 'Web Development',
    isFeatured: true,
    order: 1
  },
  {
    _id: 'mock-proj-2',
    title: 'NeuroScan — Brain MRI Lesion Classifier',
    slug: 'neuroscan-mri-classifier',
    tagline: 'Convolutional neural network for semantic segmentation and multi-class anomaly detection.',
    description: 'An academic research project implementing a customized U-Net / ResNet architecture for automated lesion detection on brain MRI sequences with high sensitivity.',
    problemSolved: 'Manual boundary outlining of MRI tissue scans is labor-intensive and prone to inter-observer variability during clinical triage.',
    features: [
      'Multi-modal MRI slice preprocessing (contrast normalization and skull stripping)',
      'Custom loss function combining Dice score and Focal loss for class imbalance',
      'Inference microservice with Grad-CAM visualization for model explainability',
      'Web-based DICOM/PNG upload and heatmap overlay interface'
    ],
    techStack: ['Python', 'PyTorch', 'FastAPI', 'NumPy', 'OpenCV', 'React'],
    architecture: 'FastAPI microservice exposing a PyTorch model inference pipeline with asynchronous background processing and React-based interactive canvas visualization.',
    challenges: 'Severe class imbalance in lesion pixel count, mitigated using weighted focal loss and extensive spatial data augmentation.',
    githubUrl: 'https://github.com/example/neuroscan',
    liveDemoUrl: '',
    imageUrl: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=1200&q=80',
    category: 'Machine Learning',
    isFeatured: true,
    order: 2
  },
  {
    _id: 'mock-proj-3',
    title: 'CloudVault — Distributed Key-Value Store',
    slug: 'cloudvault-distributed-kv',
    tagline: 'Fault-tolerant in-memory key-value storage engine with Raft consensus protocol.',
    description: 'CloudVault is a distributed, linearizable key-value store built to study consensus algorithms, replication logs, and leader election under network partitions.',
    problemSolved: 'Ensuring strong data consistency across distributed nodes during node failures or network split-brain scenarios.',
    features: [
      'Raft consensus implementation: leader election, log replication, and heartbeats',
      'Write-ahead logging (WAL) with snapshot compaction for crash recovery',
      'REST and gRPC client interfaces with automatic leader redirection',
      'Simulated chaos testing harness to verify split-brain safety'
    ],
    techStack: ['Node.js', 'C++', 'gRPC', 'Docker', 'Jest'],
    architecture: 'Decentralized cluster where nodes communicate state transitions via gRPC RPCs, maintaining an in-memory B-tree state machine backed by sequential disk logs.',
    challenges: 'Preventing duplicate state machine commits during leader re-elections, solved by strict term matching and index boundary checks.',
    githubUrl: 'https://github.com/example/cloudvault',
    liveDemoUrl: '',
    imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
    category: 'Systems / Backend',
    isFeatured: true,
    order: 3
  },
  {
    _id: 'mock-proj-4',
    title: 'AlgoVisualizer — Interactive Algorithm Lab',
    slug: 'algo-visualizer-lab',
    tagline: 'Step-by-step visualizer for graph traversal, dynamic programming, and sorting algorithms.',
    description: 'An educational web application allowing students and engineers to step through algorithms with variable playback speed, custom inputs, and memory state tracking.',
    problemSolved: 'Abstract algorithmic concepts like recursion stacks and graph pathfinding are difficult to grasp without dynamic visual representation.',
    features: [
      'Dijkstra, A*, BFS, and DFS graph pathfinding with wall placement and maze generation',
      'Sorting visualizer (QuickSort, MergeSort, HeapSort) with comparison and swap counters',
      'Dynamic programming grid fill animations for Knapsack and LCS problems',
      'Step-backward and step-forward time-travel debugging'
    ],
    techStack: ['React', 'JavaScript', 'HTML5 Canvas', 'Tailwind CSS', 'Vite'],
    architecture: 'Generator-based step execution yielding frame snapshots rendered onto an HTML5 canvas and SVG state display.',
    challenges: 'Maintaining smooth 60fps animations with large array sizes, optimized by decoupling state step calculations from canvas draw ticks.',
    githubUrl: 'https://github.com/example/algo-visualizer',
    liveDemoUrl: 'https://algo-visualizer.example.com',
    imageUrl: 'https://images.unsplash.com/photo-1516116211227-bbc0429fdf3d?auto=format&fit=crop&w=1200&q=80',
    category: 'Web Development',
    isFeatured: false,
    order: 4
  },
  {
    _id: 'mock-proj-5',
    title: 'EdgePulse — IoT Telemetry and Alerting Engine',
    slug: 'edgepulse-telemetry',
    tagline: 'Lightweight MQTT broker listener with real-time anomaly alerts and rule engine.',
    description: 'EdgePulse ingests streaming sensor data from simulated environmental monitors, checks values against configurable threshold rules, and broadcasts push notifications.',
    problemSolved: 'Edge computing setups require low-overhead ingestion pipelines that can filter noisy sensor streams before saving to cold storage.',
    features: [
      'MQTT / WebSocket gateway supporting hundreds of concurrent telemetry feeds',
      'Dynamic threshold evaluation engine with sliding window calculations',
      'Configurable webhook and email alerting triggers',
      'CSV / JSON time-series export for downstream data analysis'
    ],
    techStack: ['Node.js', 'Express', 'MongoDB', 'MQTT', 'WebSockets', 'Tailwind CSS'],
    architecture: 'Event-driven pub/sub architecture dispatching incoming sensor payloads through an in-memory rule evaluator before persistence in MongoDB time-series collections.',
    challenges: 'Preventing alert fatigue caused by transient sensor spikes, resolved by introducing debounce windows and hysteresis thresholds.',
    githubUrl: 'https://github.com/example/edgepulse',
    liveDemoUrl: '',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    category: 'Systems / Backend',
    isFeatured: false,
    order: 5
  }
];
