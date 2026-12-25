export const profile = {
  name: "Furong Huang",
  researchFocus: "Machine learning and collective intelligence",
  labName: "Furong Lab",
  title: "Associate Professor of Computer Science",
  institution: "University of Maryland",
  facultyUrl: "https://www.cs.umd.edu/people/furongh",
  company: {
    name: "All Purpose",
    title: "Co-Founder & Chief Scientific Officer",
    url: "https://allpurpose.com/",
    launchPosts: {
      linkedin: "https://www.linkedin.com/posts/furong-huang_allpurpose-share-7538600239482732545-sfIA/",
      x: "https://x.com/furongh/status/2132839156015358052"
    }
  },
  location: "Brendan Iribe Center",
  scholar: "https://scholar.google.com/citations?hl=en&user=13yyuCcAAAAJ",
  x: "https://twitter.com/furongh",
  linkedin: "https://www.linkedin.com/in/furong-huang",
  youtube: "https://www.youtube.com/@furongh",
  huggingface: "https://huggingface.co/furonghuang-lab"
};

export const inquiryFormUrl = "https://docs.google.com/forms/d/e/1FAIpQLSfCDcDLdyErXGUtSD10RALfIqLhKwvE9UW-0ug37RbPuQKPVA/viewform";

export const affiliations = [
  { label: "Department of Computer Science", href: "https://www.cs.umd.edu/" },
  { label: "Center for Machine Learning · UMIACS", href: "https://ml.umd.edu/" },
  { label: "Maryland Robotics Center", href: "https://robotics.umd.edu/" },
  { label: "Applied Mathematics, Statistics, and Scientific Computation", href: "https://amsc.umd.edu/" },
  { label: "Department of Electrical and Computer Engineering", href: "https://ece.umd.edu/" }
] as const;

export const selectedRecognition = [
  { year: "2026", title: "NVIDIA Academic Grant", detail: "Support for frontier academic research in artificial intelligence." },
  { year: "2024", title: "NeurIPS workshop Best Paper Award", detail: "New Frontiers in Adversarial Machine Learning (AdvML Frontier)." },
  { year: "2024", title: "NSF NAIRR Pilot Award", detail: "Guardians of Integrity in AI: Establishing Trust, Originality, and Ethical Standards." },
  { year: "2023", title: "Microsoft Accelerate Foundation Models Research Award", detail: "Recognition and support for foundation-model research." },
  { year: "2022", title: "MIT Technology Review Innovators Under 35", detail: "Asia Pacific honoree for work on trustworthy artificial intelligence." },
  { year: "2019–2022", title: "Three JP Morgan Faculty Research Awards", detail: "AI security, robust and fair financial models, and learning over financial data streams." }
] as const;

export const applicationAreas = [
  { title: "Biology and medicine", detail: "Learning structure in brain-cell populations and human-disease hierarchies, with applications extending to therapeutic discovery." },
  { title: "Robotics and embodied systems", detail: "World models and transferable policies that help agents understand scenes, predict interaction, and act through physical bodies." },
  { title: "Resilient infrastructure", detail: "Sequential decision-making and multi-agent learning for systems such as power grids operating under uncertainty and disruption." },
  { title: "Financial integrity", detail: "Robust, private, and fair learning for financial models exposed to changing data and adversarial behavior." },
  { title: "Content authenticity", detail: "Benchmarks, attacks, and defenses for hallucination, data poisoning, AI-generated content, and invisible watermarks." },
  { title: "Efficient adaptation", detail: "Methods for updating, routing, and fine-tuning large industrial models while controlling computation and data requirements." }
] as const;

export const legacyProjects = [
  {
    id: "protected",
    area: "Robust reinforcement learning",
    title: "PROTECTED",
    summary: "Adaptive robust RL moves beyond a single worst-case policy by selecting among non-dominated policies as attack conditions change.",
    image: "/assets/projects/protected.webp",
    visualLabel: "PR",
    theme: "violet" as const,
    year: 2024,
    links: [
      { label: "Project", href: "https://protected-beyond-worst-case.github.io/home/" },
      { label: "Paper", href: "https://arxiv.org/abs/2402.12673" }
    ]
  },
  {
    id: "phtest",
    area: "AI safety and usability",
    title: "PHTest",
    summary: "A large diagnostic dataset and red-teaming method for measuring when safety-aligned language models incorrectly refuse harmless requests.",
    image: "/assets/projects/phtest.webp",
    visualLabel: "PH",
    theme: "violet" as const,
    year: 2024,
    links: [
      { label: "Project", href: "https://phtest-frf.github.io/" },
      { label: "Paper", href: "https://arxiv.org/abs/2409.00598" },
      { label: "Code", href: "https://github.com/umd-huang-lab/FalseRefusal" }
    ]
  },
  {
    id: "elbert",
    area: "Long-term fairness",
    title: "ELBERT",
    summary: "A sequential fairness framework that measures equal long-term benefit rates while preserving useful decision-making policies.",
    image: "/assets/projects/elbert.webp",
    visualLabel: "EL",
    theme: "violet" as const,
    year: 2024,
    links: [
      { label: "Project", href: "https://elbert-long-term-fairness.github.io/home/" },
      { label: "Paper", href: "https://arxiv.org/abs/2309.03426" },
      { label: "Code", href: "https://github.com/umd-huang-lab/ELBERT" }
    ]
  },
  {
    id: "easy2hard",
    area: "Generalization",
    title: "Easy2Hard-Bench",
    summary: "Standardized continuous difficulty labels reveal how language models generalize across mathematics, programming, chess, and reasoning tasks.",
    image: "/assets/projects/easy2hard.webp",
    visualLabel: "E2H",
    theme: "teal" as const,
    year: 2024,
    links: [
      { label: "Project", href: "https://easy2hardbench.github.io/home/" },
      { label: "Paper", href: "https://arxiv.org/abs/2409.18433" },
      { label: "Code", href: "https://github.com/umd-huang-lab/Easy2Hard-Bench" }
    ]
  },
  {
    id: "dyart",
    area: "Adversarial robustness",
    title: "DyART",
    summary: "Dynamics-aware robust training tracks how decision boundaries move and prioritizes vulnerable examples with the smallest margins.",
    image: "/assets/projects/dyart.webp",
    visualLabel: "Dy",
    theme: "teal" as const,
    year: 2023,
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2302.03015" },
      { label: "Code", href: "https://github.com/umd-huang-lab/Dynamics-Aware-Robust-Training" }
    ]
  }
] as const;

export const foundationalPublicationTitles = [
  "Certifiably Robust Multi-Agent Reinforcement Learning against Adversarial Communication",
  "Efficient Adversarial Training without Attacking: Worst-Case-Aware Robust Reinforcement Learning",
  "Rethinking Adversarial Policies: A Generalized Attack Formulation and Provable Defense in RL",
  "High-Dimensional Gaussian Graphical Model Selection: Walk-Summability and Local Separation Criterion",
  "High-Dimensional Structure Learning of Ising Models: Local Separation Criterion",
  "Learning High-Dimensional Mixtures of Graphical Models",
  "Escaping From Saddle Points - Online Stochastic Gradient for Tensor Decomposition",
  "Learning Deep ResNet Blocks Sequentially using Boosting Theory"
] as const;

export const socialLinks = [
  { id: "scholar", label: "Google Scholar", href: profile.scholar },
  { id: "x", label: "X / Twitter", href: profile.x },
  { id: "linkedin", label: "LinkedIn", href: profile.linkedin },
  { id: "youtube", label: "YouTube", href: profile.youtube },
  { id: "github", label: "Furong Lab on GitHub", href: "https://github.com/umd-huang-lab", rel: "noopener" },
  { id: "huggingface", label: "Hugging Face", href: profile.huggingface }
];

export {
  frontierPublicationTitles,
  impactPublicationTitles,
  projects,
  researchPillars,
  selectedPublicationTitles
} from "./researchContent";

export const news = [
  {
    date: "December 17, 2026",
    type: "Publications",
    title: "Six papers accepted to ICLR 2027",
    detail: "The papers cover information sharing and safety monitoring in multi-agent systems, agent training, language model interpretability, robot learning from a single demonstration, and robust visual watermarking.",
    href: "/publications/?q=ICLR&year=2027"
  },
  {
    date: "November 2, 2026",
    type: "Paper award",
    title: "HumanEgo receives Best Paper Award at WORLDS and Best Demo Paper Award at ScaleInfra, both IROS 2026 workshops",
    detail: "HumanEgo learns robot manipulation policies from minutes of human egocentric video, without robot demonstrations. Congratulations to all coauthors!",
    href: "https://humanego-ai.github.io/",
    links: [
      { label: "Project & awards", href: "https://humanego-ai.github.io/" },
      { label: "Paper", href: "https://arxiv.org/abs/2605.24934" }
    ]
  },
  {
    date: "October 7, 2026",
    type: "Paper award",
    title: "μ₀ receives second-place Best Paper Award at the IROS 2026 RoBoWoMo Workshop",
    detail: "μ₀: A Scalable 3D Interaction-Trace World Model learns from video to predict 3D interaction traces that transfer across embodiments. Congratulations to all coauthors!",
    href: "https://mu0-wm.github.io/",
    links: [
      { label: "Project", href: "https://mu0-wm.github.io/" },
      { label: "Paper", href: "https://arxiv.org/abs/2606.13769" }
    ]
  },
  {
    date: "October 7, 2026",
    type: "Paper award",
    title: "What to Attend, What to Keep wins Best Paper Award at the IROS 2026 Touch2Action Workshop",
    detail: "The paper introduces SkillFormer, which combines skill-conditioned vision and touch with event memory to track progress in contact-rich robotic manipulation. Congratulations to all coauthors!",
    href: "https://what-to-attend-what-to-keep.github.io/",
    links: [
      { label: "Project & award", href: "https://what-to-attend-what-to-keep.github.io/" },
      { label: "Paper", href: "https://arxiv.org/abs/2609.38494" }
    ]
  },
  {
    date: "September 9, 2026",
    type: "Tutorial talk",
    title: "From Atoms to Bits: Building the Digital Development Loop for Physical Intelligence",
    detail: "Furong presented at the ECCV 2026 tutorial \u201cEvaluating Visual Foundation and World Models\u201d in Malmö, Sweden. Drawing on IVE, DynaFLIP, μ₀, and Guava, the talk examined evaluation as infrastructure for a reliable digital development loop grounded in physical evidence.",
    href: "/blog/from-atoms-to-bits/",
    links: [
      { label: "Talk essay & papers", href: "/blog/from-atoms-to-bits/" },
      { label: "Tutorial page", href: "https://vfm-eval.github.io/" }
    ]
  },
  {
    date: "August 18, 2026",
    type: "Talk",
    title: "Toward Self-Improving Agentic Systems Across Thinking, Actions, and Workflow",
    detail: "Furong spoke at Math & AI Summer in Seattle at Amazon, covering controlled decoding, agentic critical training, and query-adaptive workflows for self-improving agentic systems.",
    href: "/talks/self-improving-agentic-systems-math-ai-summer-seattle-2026.pdf",
    links: [
      { label: "Slides (PDF)", href: "/talks/self-improving-agentic-systems-math-ai-summer-seattle-2026.pdf" }
    ]
  },
  {
    date: "August 2026",
    type: "Student impact",
    title: "From CMSC 848N to a Y Combinator-backed startup",
    detail: "UMD CS alumnus Ananth Sankaralingam (B.S. ’26), co-founder of Chromie.dev, reflects on how Furong’s graduate AI course broadened his view of what could be built with large language models.",
    href: "https://www.cs.umd.edu/article/2026/08/learning-when-pivot"
  },
  {
    date: "August 2026",
    type: "Talk",
    title: "Reasoning as Control: Toward Self-Improving Agentic Systems",
    detail: "Featured talk at the Agentic AI Summit 2026 at UC Berkeley, with slides on control across thinking, actions, and workflow.",
    href: "/blog/reasoning-as-control/",
    links: [
      { label: "Talk article", href: "/blog/reasoning-as-control/" },
      { label: "Slides (PDF)", href: "/talks/reasoning-as-control-agentic-ai-summit-2026.pdf" },
      { label: "Summit page", href: "https://rdi.berkeley.edu/events/agentic-ai-summit-2026" }
    ]
  },
  {
    date: "July 2026",
    type: "Teaching",
    title: "Generative AI Agents at DeepLearn 2026",
    detail: "An advanced summer-school course on agent architectures, reasoning, alignment, safety, and world models."
  },
  {
    date: "June 2026",
    type: "Talk",
    title: "Building Self-Improving Foundation Models",
    detail: "Auditors, actuators, and amplifiers for trustworthy AI."
  },
  {
    date: "June 2026",
    type: "Talk",
    title: "Reasoning as Control",
    detail: "Adaptive test-time compute for planning agents."
  },
  {
    date: "April 2026",
    type: "Publications",
    title: "Seven papers accepted to ICML 2026",
    detail: "Work spanning reasoning, safety, multimodal systems, scientific prediction, and multi-agent learning."
  },
  {
    date: "April 2026",
    type: "Impact",
    title: "PropensityBench adopted in Meta Muse",
    detail: "The agentic safety benchmark is used in the released Muse Spark MSL model."
  },
  {
    date: "February 2026",
    type: "Publications",
    title: "TraceGen accepted to CVPR 2026",
    detail: "World modeling in 3D trace space for cross-embodiment robot learning.",
    href: "https://tracegen.github.io/"
  },
  {
    date: "January 2026",
    type: "Recognition",
    title: "Five papers accepted to ICLR 2026",
    detail: "Including MomaGraph, selected for an oral presentation."
  },
  {
    date: "November 2025",
    type: "Recognition",
    title: "AAAI 2026 oral",
    detail: "One paper accepted and selected for an oral presentation."
  },
  {
    date: "September 2025",
    type: "Publications",
    title: "Four papers accepted to NeurIPS 2025",
    detail: "Including one spotlight presentation."
  },
  {
    date: "August 2025",
    type: "Keynote",
    title: "World-model learning for generalist agents",
    detail: "Keynote at the RLC workshop on Reinforcement Learning Beyond Rewards.",
    href: "https://rlbrew2-workshop.github.io/"
  },
  {
    date: "June 2025",
    type: "Keynote",
    title: "Computer Vision in the Wild",
    detail: "Keynote at the fourth CVPR Workshop on Computer Vision in the Wild.",
    href: "https://computer-vision-in-the-wild.github.io/"
  },
  {
    date: "April 2025",
    type: "Keynote",
    title: "Test-Time Thinking for Trust",
    detail: "Keynote at the second Texas Colloquium on Distributed Learning on enhancing generative AI agents."
  },
  {
    date: "April 2025",
    type: "Keynote",
    title: "Erasing the Invisible",
    detail: "Keynote at the ICLR Generative AI Watermarking Workshop on stress-testing watermark robustness."
  },
  {
    date: "April 2025",
    type: "Keynote",
    title: "World models for sequential decision-making",
    detail: "Keynote at the ICLR World Models Workshop on learning foundation models for action."
  },
  {
    date: "October 2024",
    type: "Keynote",
    title: "Towards Generative AI Security",
    detail: "Keynote at the New York Academy of Sciences Annual Machine Learning Symposium on stress-testing and alignment."
  },
  {
    date: "May 2024",
    type: "Career",
    title: "Promotion to associate professor with tenure",
    detail: "Promotion in the University of Maryland Department of Computer Science, effective July 1, 2024."
  },
  {
    date: "May 2024",
    type: "Talk",
    title: "Integrity in AI at the U.S. SEC",
    detail: "A talk for the SEC AI Community of Practice on multimodal approaches to misinformation and content authenticity."
  },
  {
    date: "May 2024",
    type: "Public engagement",
    title: "AskScience AMA on artificial intelligence",
    detail: "A public Reddit discussion about machine learning, trustworthy AI, and current research questions."
  },
  {
    date: "January 2024",
    type: "Service",
    title: "NSF–Amazon Fairness in AI PI Meeting",
    detail: "Chair and organizer of the Fairness in Artificial Intelligence principal-investigator meeting."
  },
  {
    date: "September 2023",
    type: "Talk",
    title: "Trustworthy Machine Learning in an Ever-Changing World",
    detail: "University of Maryland Department of Computer Science colloquium.",
    href: "https://youtu.be/jW8GaerC7qQ"
  }
];

export const blogPosts = [
  {
    slug: "world-models-a-multiverse-we-can-act-on",
    published: "2026-09-11",
    citationKey: "huang2026worldmodels",
    date: "September 11, 2026",
    title: "World Models: A Multiverse We Can Act On",
    excerpt:
      "The agentic era needs more than imagined futures: models of actionable consequences, grounded neural–symbolic abstractions, and the worlds we share.",
    tags: ["World models", "Neural–symbolic AI", "Collective agency"]
  },
  {
    slug: "from-atoms-to-bits",
    published: "2026-09-09",
    citationKey: "huang2026atomstobits",
    date: "September 9, 2026",
    title: "From Atoms to Bits: Building the Digital Development Loop for Physical Intelligence",
    excerpt:
      "Every physical trial should improve both the robot and the process that develops the next one.",
    tags: ["Physical AI", "Evaluation", "Robotics"]
  },
  {
    slug: "self-improving-agents-learning-how-to-work",
    published: "2026-09-04",
    citationKey: "huang2026selfimprovingagents",
    date: "September 4, 2026",
    title: "Self-Improving Agents: Learning How to Work",
    excerpt:
      "A self-improving agent should finish a task with more than a result: experience should change how it approaches the next one.",
    tags: ["Agentic AI", "Self-improvement", "Evaluation"]
  },
  {
    slug: "reasoning-as-control",
    published: "2026-07-30",
    citationKey: "huang2026reasoningascontrol",
    date: "July 30, 2026",
    title: "Reasoning as Control: Toward Self-Improving Agentic Systems",
    excerpt:
      "Self-improvement belongs not only inside the model, but also in the infrastructure that controls thinking, action, evaluation, and workflow composition.",
    tags: ["Agentic AI", "Test-time control", "Self-improvement"]
  },
  {
    slug: "physical-language-for-robotics",
    published: "2026-06-14",
    citationKey: "huang2026physicallanguage",
    date: "June 14, 2026",
    title: "Robotics Needs a Better Physical Language",
    excerpt:
      "Why the next generation of robot world models may depend less on bigger pixel predictors and more on compact, structured representations of interaction.",
    tags: ["Physical AI", "World models", "Robot learning"]
  },
  {
    slug: "when-students-shape-the-science",
    published: "2026-05-22",
    citationKey: "huang2026studentsshapescience",
    date: "May 22, 2026",
    title: "When Students Shape the Science",
    excerpt:
      "Six graduating researchers, six intellectual arcs, and one evolving lab vision spanning data, governance, alignment, fairness, self-improvement, and physical AI.",
    tags: ["Mentorship", "Lab vision", "Research journey"]
  },
  {
    slug: "where-has-furong-been",
    published: "2024-09-24",
    citationKey: "huang2024neuripscompetition",
    date: "September 24, 2024",
    title: "Where Has Furong Been? Behind the Scenes of Our NeurIPS Competition",
    excerpt:
      "The candid story of turning a research question about image-watermark robustness into a live NeurIPS competition—and the under-recognized service work behind it.",
    tags: ["AI content detection", "Image watermarks", "Academic service"]
  },
  {
    slug: "neurips-2022",
    published: "2022-11-23",
    citationKey: "huang2022neuripspapers",
    date: "November 23, 2022",
    title: "NeurIPS ’22 Main Conference Papers from Furong Lab @ UMD",
    excerpt:
      "Six papers spanning fairness under distribution shift, robust reinforcement learning, distributed training, model invariance, and trustworthy machine learning.",
    tags: ["NeurIPS", "Publications", "Lab news"]
  }
];
