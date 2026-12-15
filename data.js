/* =====================================================================
   RISE Lab website — ALL CONTENT LIVES IN THIS FILE.
   Edit the values below and the whole site updates. No build step.
   Rules: only change text between the quote marks "...", and do not
   type a plain " inside a text (use ' or curly quotes “ ” instead).
   ===================================================================== */

const LAB = {
  shortName: "RISE Lab",
  name: "Robotics, Imaging & Sensing with Explainable AI Lab",
  nameKo: "설명 가능한 AI 기반 로보틱스·영상·센싱 연구실",
  department: "", // e.g. "Department of Mechanical, Robotics and Energy Engineering" — leave "" to hide
  university: "Dongguk University",
  address: "30, Pildong-ro 1-gil, Jung-gu, Seoul 04620, Republic of Korea",
  addressKo: "(04620) 서울특별시 중구 필동로 1길 30, 동국대학교",
  office: "", // e.g. "New Engineering Building, Room 000" — leave "" to hide
  email: "rehanakram@dgu.ac.kr",
  tagline:
    "We teach machines to see and to sense when something is wrong — explainable deep learning for robot health monitoring, fault diagnosis and computer vision that keeps working with limited data in messy, real-world conditions.",
  welcome:
    "Welcome to the Robotics, Imaging & Sensing with Explainable AI (RISE) Lab at Dongguk University. We build artificial intelligence that helps machines rise to real-world conditions — noisy sensors, cluttered scenes and very little labelled data — and that can show why it made each decision. On the robotics and sensing side, we develop anomaly detection, fault diagnosis and prognostics and health management (PHM) for industrial robots, using multisensor fusion and edge AI for real-time condition monitoring. On the imaging side, we design custom deep networks for crop and weed segmentation, plant disease classification and medical image analysis. Attention maps, fractal-dimension analysis and other explainability tools run through our work, alongside knowledge distillation and learning from small, heterogeneous datasets.",
  welcomeKo:
    "동국대학교 RISE 연구실은 잡음이 많은 센서, 복잡한 장면, 적은 학습 데이터 등 실제 환경에서도 잘 작동하고 판단 근거를 설명할 수 있는 인공지능을 연구합니다. 산업용 로봇의 이상 탐지, 고장 진단, 고장 예지 및 건전성 관리(PHM)를 위해 다중 센서 융합과 엣지 AI 기반 실시간 상태 모니터링을 개발하며, 작물·잡초 분할, 식물 병해 분류, 의료 영상 분석을 위한 맞춤형 딥러닝 네트워크를 연구합니다. 어텐션 맵, 프랙탈 차원 분석 등 설명 가능한 AI 기법과 지식 증류, 소량·이질적 데이터 학습에 중점을 둡니다.",
  /* Numbers shown on the home page. Edit freely. */
  stats: [
    { value: "10", label: "Journal articles" },
    { value: "123", label: "Citations" },
    { value: "7", label: "h-index" },
    { value: "5", label: "Journals served (editorial)" },
  ],
  statsNote: "Citation metrics from Prof. Akram’s CV — see Google Scholar for live counts.",
};

const PI = {
  name: "Rehan Akram",
  degree: "Department of Mechanical, Robotics and Energy Engineering",
  title: "Assistant Professor",
  role: "Principal Investigator, RISE Lab",
  photo: "rehan-akram.jpg",
  links: {
    scholar: "https://scholar.google.com/citations?hl=en&user=Ljy-ciUAAAAJ",
    orcid: "https://orcid.org/0000-0003-3089-7210",
    linkedin: "https://www.linkedin.com/in/rehan-akram-phd-28765a86/",
  },
  bio:
    "Prof. Rehan Akram is an Assistant Professor in the Department of Mechanical, Robotics and Energy Engineering at Dongguk University, where he leads the RISE Lab. He received his Ph.D. in Electronics and Electrical Engineering from Dongguk University in 2026, with a thesis on deep learning frameworks for agricultural image analysis under challenging field conditions. His research spans robotic prognostics and health management, deep-learning-based anomaly detection and fault diagnosis for industrial robots, multisensor fusion and edge AI, and computer vision for agriculture and medicine. He designs custom networks built on attention, hierarchical feature fusion, fractal-dimension analysis and knowledge distillation that remain accurate with small training sets. Before joining Dongguk, he taught computer science in Rawalpindi, Pakistan, and worked as a research assistant at NASIR Labs, FUUAST. He has published 10 journal articles in venues including Engineering Applications of Artificial Intelligence and Expert Systems with Applications.",
  interests: [
    "Robotic prognostics & health management (PHM)",
    "Anomaly detection & fault diagnosis in industrial robots",
    "Multisensor fusion & edge AI",
    "Explainable AI (XAI) & attention maps",
    "Custom deep network design",
    "Knowledge distillation & data-efficient learning",
    "Crop & weed segmentation",
    "Plant disease classification",
    "Medical image–based disease classification",
  ],
  education: [
    { degree: "Ph.D., Electronics and Electrical Engineering", school: "Dongguk University, Seoul, Korea", year: "2022 – 2026",
      note: "Major: Multimedia Contents and Signal Processing · Thesis: Deep Learning Frameworks for Agricultural Image Analysis under Challenging Field Conditions · Advisor: Prof. Kang Ryoung Park" },
    { degree: "M.S., Computer Science", school: "Federal Urdu University of Arts, Science & Technology (FUUAST), Islamabad, Pakistan", year: "2018 – 2022",
      note: "Thesis: Towards Big Data Electricity Theft Detection Based on Improved RUSBoost Classifiers in Smart Grid" },
    { degree: "B.S., Computer Science", school: "University of Sargodha, Sargodha, Pakistan", year: "2013 – 2017" },
    { degree: "B.Ed., Educational Technology and Evaluation", school: "Allama Iqbal Open University, Islamabad, Pakistan", year: "2019 – 2020" },
  ],
  experience: [
    { position: "Assistant Professor", place: "Department of Mechanical, Robotics and Energy Engineering, Dongguk University, Seoul, Korea", year: "2026.09 – Present" },
    { position: "Research Assistant", place: "Dongguk University, Seoul, Korea", year: "2022 – 2026" },
    { position: "Lecturer", place: "Rawalpindi Women University, Rawalpindi, Pakistan", year: "2022" },
    { position: "Lecturer", place: "Govt. Graduate College Satellite Town, Rawalpindi, Pakistan", year: "2019 – 2022" },
    { position: "Research Assistant", place: "NASIR Labs, FUUAST, Islamabad, Pakistan", year: "2018 – 2021" },
  ],
  service: [
    { text: "Engineering Applications of Artificial Intelligence", year: "Editorial" },
    { text: "Expert Systems with Applications", year: "Editorial" },
    { text: "Plant Phenomics", year: "Editorial" },
    { text: "Fractal and Fractional", year: "Editorial" },
    { text: "PLoS One", year: "Editorial" },
  ],
  awards: [
    { text: "Fully funded Ph.D. scholarship — Dongguk University, Seoul", year: "2022 – 2026" },
    { text: "Partially funded M.S. scholarship — FUUAST, Islamabad", year: "2018 – 2021" },
  ],
  skills: ["Python", "PyTorch", "MATLAB", "NumPy", "Matplotlib", "Seaborn", "LaTeX"],
};

/* People — grouped by degree. status: "current" | "alumni"
   group: "postdoc" | "phd" | "ms" | "undergrad" */
const PEOPLE = [
  { name: "Muhammad Haseeb", group: "phd", status: "current", photo: "muhammad-haseeb.jpg", since: "2025",
    topic: "Machine learning, artificial intelligence and finite element analysis", email: "mhaseeb@dgu.ac.kr" },
  { name: "Zain Ul Abideen Siddiqui", group: "ms", status: "current", photo: "zain-ul-abideen-siddiqui.jpg",
    topic: "AI-driven robotics, industrial robot monitoring, anomaly detection and predictive maintenance", email: "zainulabideensiddiqui@dgu.ac.kr" },
];

/* Research areas. icon/art: phm | fusion | efficient | agri | medical | vision */
const RESEARCH = [
  {
    id: "phm",
    title: "Robotic PHM & Fault Diagnosis",
    art: "phm",
    current: true,
    summary:
      "Prognostics and health management for industrial robots: deep-learning anomaly detection, fault diagnosis and remaining-useful-life estimation from joint torque, current, vibration and acoustic signals — so faults are caught before they stop a production line.",
    keywords: ["Anomaly detection", "Fault diagnosis", "Industrial robots", "Predictive maintenance", "PHM"],
  },
  {
    id: "fusion",
    title: "Multisensor Fusion & Edge AI",
    art: "fusion",
    current: true,
    summary:
      "Combining complementary sensors — vision, inertial, acoustic and electrical — and compressing models to run in real time on embedded and edge devices beside the robot, the drone or the machine.",
    keywords: ["Sensor fusion", "Edge computing", "Real-time monitoring", "Lightweight networks"],
  },
  {
    id: "efficient",
    title: "Data-Efficient & Custom Deep Networks",
    art: "efficient",
    summary:
      "Novel architectures built for the problem at hand: attention-driven and hierarchical feature fusion, dilated multi-level networks, fractal-dimension estimation and knowledge distillation that stay accurate with small, heterogeneous training sets.",
    keywords: ["Attention", "Knowledge distillation", "Small data", "Feature fusion", "Fractal dimension"],
  },
  {
    id: "agri",
    title: "Agricultural Computer Vision",
    art: "agri",
    summary:
      "Crop and weed segmentation from ground and UAV multispectral imagery, and plant disease classification under low light and cluttered backgrounds — perception for precision agriculture and field robots.",
    keywords: ["Crop & weed segmentation", "UAV imagery", "Plant disease", "Precision agriculture"],
  },
  {
    id: "medical",
    title: "Medical Image Intelligence",
    art: "medical",
    summary:
      "Robust disease classification and segmentation from challenging medical data: brain tumour segmentation, virus classification in electron microscopy, cancer diagnosis from hyperspectral pathology and sleep apnea detection.",
    keywords: ["Tumour segmentation", "Microscopy", "Hyperspectral pathology", "Biosignals"],
  },
  {
    id: "vision",
    title: "Robot Perception",
    art: "vision",
    summary:
      "Visual perception that lets robots and autonomous systems understand cluttered, changing environments — bringing our segmentation and recognition networks onto mobile, aerial and industrial robotic platforms.",
    keywords: ["Semantic segmentation", "Autonomous systems", "Scene understanding"],
  },
];

/* Publications.
   type:   "journal" | "conference" | "patent"
   status: optional, e.g. "Under review"
   metrics: optional badge text
   tags:   research ids from RESEARCH above
   doi:    optional, e.g. "10.1016/j.eswa.2026.000000" (adds a DOI button)
   Names listed in LAB_MEMBERS are highlighted automatically. */
const LAB_MEMBERS = ["Rehan Akram", "Muhammad Haseeb", "Zain Ul Abideen Siddiqui"];

const PUBLICATIONS = [
  /* ---------------- Journals ---------------- */
  { id: "J11", type: "journal", year: 2026, status: "Under review",
    authors: "Muhammad Irfan, Jun Seo Kim, Seong In Jeong, Rehan Akram, Hafiz Ali Hamza Gondal, Muhammad Hamza Tariq, Kang Ryoung Park",
    title: "PRC-Net: Progressive Receptive-field Context-Aware Network for Unmanned Aerial Vehicle-based Semantic Segmentation",
    venue: "Expert Systems with Applications", tags: ["agri", "vision"] },
  { id: "J10", type: "journal", year: 2026,
    authors: "Muhammad Irfan, Jung Soo Kim, Seong In Jeong, Rehan Akram, Hafiz Ali Hamza Gondal, Muhammad Hamza Tariq, Kang Ryoung Park",
    title: "Unmanned Aerial Vehicle-based Weed Segmentation from Multispectral Imagery in an Edge Computing Environment",
    venue: "Expert Systems with Applications", detail: "Vol. 326", metrics: "IF 7.5 · Top 6.1%", tags: ["agri", "fusion", "vision"] },
  { id: "J09", type: "journal", year: 2025,
    authors: "Hafiz Ali Hamza Gondal, Seong In Jeong, Won Ho Jang, Jun Seo Kim, Rehan Akram, Muhammad Irfan, Muhammad Hamza Tariq, Kang Ryoung Park",
    title: "Artificial Intelligence-Based Plant Disease Classification in Low-Light Environments",
    venue: "Fractal and Fractional", detail: "9(11)", metrics: "IF 3.6 · Top 11.5%", tags: ["agri"] },
  { id: "J08", type: "journal", year: 2025,
    authors: "Nadeem Ullah, Haseeb Sultan, Jin Seong Hong, Seung Gu Kim, Rehan Akram, Kang Ryoung Park",
    title: "Convolutional Self-Attention with Adaptive Channel-Attention Network for Obstructive Sleep Apnea Detection Using Limited Training Data",
    venue: "Engineering Applications of Artificial Intelligence", detail: "Vol. 156", metrics: "IF 7.5 · Top 2.5%", tags: ["medical", "efficient"] },
  { id: "J07", type: "journal", year: 2025,
    authors: "Rehan Akram, Jung Soo Kim, Min Su Jeong, Hafiz Ali Hamza Gondal, Muhammad Hamza Tariq, Muhammad Irfan, Kang Ryoung Park",
    title: "Attention-Driven and Hierarchical Feature Fusion Network for Crop and Weed Segmentation with Fractal Dimension Estimation",
    venue: "Fractal and Fractional", detail: "9(9)", metrics: "IF 3.6 · Top 11.5%", tags: ["agri", "efficient"] },
  { id: "J06", type: "journal", year: 2025,
    authors: "Muhammad Hamza Tariq, Haseeb Sultan, Rehan Akram, Seung Gu Kim, Jung Soo Kim, Muhammad Usman, Hafiz Ali Hamza Gondal, Juwon Seo, Yong Ho Lee, Kang Ryoung Park",
    title: "Estimation of Fractal Dimensions and Classification of Plant Disease with Complex Backgrounds",
    venue: "Fractal and Fractional", detail: "9(5)", metrics: "IF 3.6 · Top 11.5%", tags: ["agri", "efficient"] },
  { id: "J05", type: "journal", year: 2024,
    authors: "Muhammad Usman, Haseeb Sultan, Jin Seong Hong, Seung Gu Kim, Rehan Akram, Hafiz Ali Hamza Gondal, Muhammad Hamza Tariq, Kang Ryoung Park",
    title: "Dilated Multilevel Fused Network for Virus Classification Using Transmission Electron Microscopy Images",
    venue: "Engineering Applications of Artificial Intelligence", detail: "Vol. 138", metrics: "IF 8.0 · Top 5%", tags: ["medical", "efficient"] },
  { id: "J04", type: "journal", year: 2024,
    authors: "Rehan Akram, Jin Seong Hong, Seung Gu Kim, Haseeb Sultan, Muhammad Usman, Hafiz Ali Hamza Gondal, Muhammad Hamza Tariq, Nadeem Ullah, Kang Ryoung Park",
    title: "Crop and Weed Segmentation and Fractal Dimension Estimation Using Small Training Data in Heterogeneous Data Environment",
    venue: "Fractal and Fractional", detail: "8(5)", metrics: "IF 5.4 · Top 7.9%", tags: ["agri", "efficient"] },
  { id: "J03", type: "journal", year: 2024,
    authors: "Abdul Wahid, Tahir Mahmood, Jin Seong Hong, Seung Gu Kim, Nadeem Ullah, Rehan Akram, Kang Ryoung Park",
    title: "Multi-Path Residual Attention Network for Cancer Diagnosis Robust to a Small Number of Training Data of Microscopic Hyperspectral Pathological Images",
    venue: "Engineering Applications of Artificial Intelligence", detail: "Vol. 133", metrics: "IF 8.0 · Top 5%", tags: ["medical", "efficient"] },
  { id: "J02", type: "journal", year: 2023,
    authors: "Haseeb Sultan, Muhammad Owais, Se Hyun Nam, Adnan Haider, Rehan Akram, Muhammad Usman, Kang Ryoung Park",
    title: "MDFU-Net: Multiscale Dilated Features Up-Sampling Network for Accurate Segmentation of Tumor from Heterogeneous Brain Data",
    venue: "Journal of King Saud University – Computer and Information Sciences", detail: "35(5)", metrics: "IF 7.5 · Top 7.01%", tags: ["medical"] },
  { id: "J01", type: "journal", year: 2021,
    authors: "Rehan Akram, Nasir Ayub, Imran Khan, Fahad R. Albogamy, Gul Rukh, Sheraz Khan, Muhammad Shiraz, Kashif Rizwan",
    title: "Towards Big Data Electricity Theft Detection Based on Improved RUSBoost Classifiers in Smart Grid",
    venue: "Energies", detail: "14(23)", metrics: "IF 3.0", tags: ["efficient"] },

  /* ---------------- Conferences ---------------- */
  { id: "C01", type: "conference", year: 2025,
    authors: "Hafiz Ali Hamza Gondal, Rehan Akram, Quratulain Zahid",
    title: "KD-PointNest4: A Knowledge Distillation Framework for Tomato Disease Classification Using Real and Synthetic Images Generated by DALL-E 3",
    venue: "22nd International Conference on Frontiers of Information Technology (FIT’25), COMSATS University, Islamabad, Pakistan", tags: ["agri", "efficient"] },
];

/* News / Notice — newest first. date: "YYYY.MM" or "YYYY". tag: Lab | Paper | Talk | Award */
const NEWS = [
  { date: "2026.09", tag: "Lab", text: "Prof. Rehan Akram joins Dongguk University as Assistant Professor and launches the RISE Lab, focusing on robotic PHM and computer vision." },
  { date: "2026", tag: "Paper", text: "UAV-based weed segmentation from multispectral imagery in an edge computing environment published in <em>Expert Systems with Applications</em> (IF 7.5)." },
  { date: "2026", tag: "Lab", text: "Rehan Akram receives his Ph.D. in Electronics and Electrical Engineering from Dongguk University." },
  { date: "2025.12", tag: "Talk", text: "KD-PointNest4 — knowledge distillation for tomato disease classification with real and DALL-E 3 synthetic images — presented at FIT’25, Islamabad." },
  { date: "2025", tag: "Paper", text: "Plant disease classification in low-light environments published in <em>Fractal and Fractional</em>." },
  { date: "2025", tag: "Paper", text: "Convolutional self-attention network for sleep apnea detection with limited training data published in <em>Engineering Applications of Artificial Intelligence</em> (Top 2.5%)." },
  { date: "2025", tag: "Paper", text: "Attention-driven hierarchical feature fusion network for crop and weed segmentation published in <em>Fractal and Fractional</em>." },
  { date: "2024", tag: "Paper", text: "Dilated multilevel fused network for virus classification in electron microscopy published in <em>Engineering Applications of Artificial Intelligence</em>." },
];

/* Recruiting banner on the home, people & contact pages. Set open:false to hide. */
const RECRUITING = {
  open: true,
  text: "We are looking for motivated M.S., Ph.D. and integrated M.S.–Ph.D. students and undergraduate interns interested in robot health monitoring, anomaly detection, computer vision and deep learning. Experience with Python and PyTorch is a plus. Send your CV and a short statement of interest to",
};
