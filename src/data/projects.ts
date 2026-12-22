export type ProjectStat = {
  label: string;
  value: string;
};

export type ProjectBullet = {
  label: string;
  text: string;
};

export type ProjectSection = {
  title: string;
  content: string;
  bullets?: ProjectBullet[];
};

export type ProjectCallout = {
  type: "note" | "warning";
  text: string;
};

export type Project = {
  id: string;
  title: string;
  category: "Flagship" | "Featured" | "Supporting" | "Collection" | "Learning";
  description: string;
  technologies: string[];
  link?: string;
  github?: string;
  image?: string;
  featured?: boolean;
  heroImage?: string;
  stats?: ProjectStat[];
  demoUrl?: string;
  callout?: ProjectCallout;
  sections?: ProjectSection[];
};

export const projects: Project[] = [
  {
    id: "asthma-v2",
    title: "Asthma Risk Screening Tool V2",
    category: "Flagship",
    description: "A preliminary clinical decision support tool for asthma risk screening. Features machine learning preprocessing, EDA, and SHAP-based model explainability served via a FastAPI backend to a React interface.",
    technologies: ["React", "FastAPI", "XGBoost", "SHAP", "Vite", "Python"],
    github: "https://github.com/RP-Hubb/Asthma-risk-screening-tool-v2",
    featured: true,
    heroImage: "/projects/asthma-hero.jpg",
    demoUrl: "https://asthma-risk-screening-tool-v2.vercel.app",
    stats: [
      { label: "Clinical Survey Inputs", value: "15" },
      { label: "Engineered Features", value: "21" },
      { label: "Explainability Coverage", value: "100% SHAP" },
      { label: "Backend Architecture", value: "FastAPI Async" },
    ],
    callout: {
      type: "note",
      text: "Preliminary asthma risk screening / clinical decision support tool developed under Dr. Lokesh Sharma's mentorship at ICMR–National Institute of Occupational Health (NIOH). It is a research and screening tool, NOT a diagnostic system.",
    },
    sections: [
      {
        title: "Clinical Context & Screening Bottlenecks",
        content: "Asthma risk screening often relies on fragmented clinical surveys. Under the mentorship of Dr. Lokesh Sharma at the ICMR–National Institute of Occupational Health (NIOH), the goal was to develop a preliminary clinical decision support tool that leverages machine learning to assess asthma risk effectively, providing clear explanations for its predictions.",
      },
      {
        title: "Architecture & Machine Learning Pipeline",
        content: "The architecture decouples data ingestion and machine learning inference from the presentation layer, ensuring high throughput and modular maintenance.",
        bullets: [
          {
            label: "Backend (FastAPI)",
            text: "Chosen for its speed, automatic interactive API documentation, and native async support in Python. It serves the XGBoost model efficiently.",
          },
          {
            label: "ML Pipeline (XGBoost + SHAP)",
            text: "After extensive EDA and model comparison, XGBoost was selected for its performance on tabular data. SHAP (SHapley Additive exPlanations) was integrated to ensure the model wasn't a 'black box,' outputting summary and bar plots to explain feature importance to clinicians.",
          },
          {
            label: "Frontend (React + Vite)",
            text: "Provides a fast, interactive user interface for data input and visualization of the risk screening results.",
          },
        ],
      },
      {
        title: "Implementation & Pipeline Verification",
        content: "The resulting V2 tool successfully processes patient features through the preprocessor (xgb_preprocessor.py), queries the xgboost_model.pkl, and returns both a risk assessment and a SHAP explanation. This project demonstrated the ability to ship a complete ML pipeline—from DatasetML.ipynb exploration to a deployed React interface.",
      },
    ],
  },
  {
    id: "dsa-visualizer",
    title: "DSA Visualizer",
    category: "Featured",
    description: "An interactive educational tool demonstrating algorithms in real-time. Features BFS/DFS graph visualizations with draggable nodes, algorithm race modes, and state-driven animations.",
    technologies: ["React 19", "Vite", "Tailwind CSS v4", "Framer Motion", "Zustand"],
    github: "https://github.com/RP-Hubb/DSA-Visualizer",
    featured: true,
    heroImage: "/projects/dsa-hero.jpg",
    demoUrl: "https://dsa-visualizer-main.vercel.app",
    stats: [
      { label: "Sorting Algorithms", value: "5" },
      { label: "Graph Traversals", value: "BFS + DFS" },
      { label: "Data Structures", value: "5 Structures" },
      { label: "Evaluation Quizzes", value: "8 Questions" },
    ],
    sections: [
      {
        title: "Interactive Visual Cognition",
        content: "Understanding Data Structures and Algorithms requires more than just reading code. It requires visualization. The DSA Visualizer was built to provide an interactive, real-time educational tool for sorting algorithms and graph traversals.",
      },
      {
        title: "Engineering the Visuals & State Dynamics",
        content: "The core challenge was state management and rendering performance. React 19 and Zustand were selected to manage complex algorithm states without prop-drilling or excessive re-renders.",
        bullets: [
          {
            label: "State Management (Zustand)",
            text: "Zustand provided a lightweight, fast global store to manage the step-by-step execution of algorithms with a single source of truth.",
          },
          {
            label: "Animations (Framer Motion)",
            text: "Handles the smooth transitions of sorting bars and draggable graph nodes, making the algorithm's execution tangible.",
          },
          {
            label: "Interactive Graphs",
            text: "Implementing BFS and DFS visualizers required a custom node/edge system where nodes are draggable, and edges dynamically update their positions in real time.",
          },
        ],
      },
      {
        title: "Features & Comparative Analysis",
        content: "The visualizer includes an algorithm race mode for direct comparisons and an 8-question quiz mode to test conceptual understanding. It demonstrates strong frontend engineering, focusing on user interaction, state complexity, and animation performance.",
      },
    ],
  },
  {
    id: "quant-lab",
    title: "Quant Lab Collection",
    category: "Collection",
    description: "A repository of quantitative modeling and analytical experiments, focusing on financial concepts like Monte Carlo simulation, efficient frontiers, and volatility forecasting using synthetic data.",
    technologies: ["Python", "Pandas", "Numpy", "Scikit-Learn", "Matplotlib"],
    github: "https://github.com/RP-Hubb",
    sections: [
      {
        title: "Analytical Objectives & Scope",
        content: "A modular suite of quantitative finance models and numerical experiments exploring portfolio variance optimization, stochastic calculus simulations, and risk factor decomposition using NumPy, Pandas, and Scikit-Learn.",
      },
    ],
  },
  {
    id: "sudoku-solver",
    title: "Sudoku Solver",
    category: "Supporting",
    description: "A rigorous Python implementation of a recursive backtracking algorithm, built with typed and linted Python code.",
    technologies: ["Python", "Algorithms", "Testing"],
    github: "https://github.com/RP-Hubb",
    sections: [
      {
        title: "Algorithm Design & Verification",
        content: "A deterministic recursive constraint satisfaction solver utilizing constraint propagation and backtracking. Fully typed with Python type hints and validated through automated unit test suites.",
      },
    ],
  },
  {
    id: "e-waste",
    title: "E-Waste Classification",
    category: "Learning",
    description: "Coursework project developed as part of Skills4Future (Edunet).",
    technologies: ["Python", "Machine Learning"],
    github: "https://github.com/RP-Hubb",
    sections: [
      {
        title: "Project Scope & Model Exploration",
        content: "Exploratory computer vision and machine learning classification project developed as coursework under the Skills4Future (Edunet) initiative.",
      },
    ],
  },
];
