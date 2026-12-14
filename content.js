/* =====================================================================
   EDIT YOUR PORTFOLIO HERE
   ---------------------------------------------------------------------
   Everything you see on the website comes from this file.
   - Change any text between the quotes "like this".
   - Wrap words in **double stars** to make them bold/white.
   - To add an item to a list, copy one { ... }, block, paste it below,
     and keep the comma between blocks.
   - Save (commit) on GitHub -> the site updates in about 1 minute.
   ===================================================================== */

window.SITE = {
  // ---------------- FONT SIZES ----------------
  // 1 = normal size.  0.9 = 10% smaller.  1.1 = 10% bigger.
  fontSizes: {
    "headline":       1,   // your name at the top
    "section-titles": 1,   // "Experience", "Projects", "Skills"...
    "card-titles":    1,   // titles of jobs, projects, skill groups
    "numbers":        1,   // the three numbers under the intro
    "text":           1    // all normal paragraph text
  },

  name: "Karthickk Rahul Srinivasan",
  title: "Industrial Engineer · Process · Quality · Supply Chain · CAD",   // line under your name
  firstName: "Karthick",
  initials: "KS",
  location: "Ostrava, Czech Republic",
  status: "Open to internships & graduate roles",        // small green badge top-right
  email: "karthickrahul8@gmail.com",
  linkedin: "https://www.linkedin.com/in/karthickk-srinivasan",
  github: "https://github.com/karthickrahul",
  phone: "",                             // leave "" to hide it

  // Put a photo file (e.g. photo.jpg) in the repo and write its name here.
  // Leave "" to show the KS monogram instead.
  photo: "photo.jpg",

  // Upload your CV as a PDF (e.g. Karthick_Srinivasan_CV.pdf) and write its name here.
  // A "Download CV" button appears. Leave "" to hide the button.
  cvFile: "",

  hero: {
    headline: "Focused on",              // text before the rotating red words
    // These rotate in red, in sync with the drawing (impeller, control chart, gear).
    rotatingWords: ["process engineering", "quality & SPC", "supply chain planning", "CAD & mechanical design"],
    intro: "M.Sc. Industrial Engineering student at **VŠB – Technical University of Ostrava**. Mechanical engineer with hands-on experience in **quality and production** on a pump manufacturing floor, now analysing real production data with SPC, simulation and computer vision.",
    stats: [
      { value: "20", unit: "%",    text: "Pump shaft efficiency gain from a CAD redesign at Sri Vigneshwaraa Pumps" },
      { value: "98", unit: "%",    text: "Defective parts flagged by my YOLO steel-defect model on the NEU-DET test set" },
      { value: "+16", unit: "%",   text: "Output per shift in a validated simulation of a 4-robot assembly cell" }
    ]
  },

  about: {
    paragraphs: [
      "I started in **mechanical design**: CAD models, drawings and prototypes, including R&D work at Kone Elevators. At Sri Vigneshwaraa Pumps I moved onto the shop floor, working on **inspection, production and process quality** for centrifugal pumps.",
      "That work showed me that most problems on a line are measurement problems first. So I learned Python and Power BI, and now I build tools for **SPC, line balancing, defect detection and flow simulation** alongside my Industrial Engineering master's in Ostrava."
    ],
    facts: [
      { label: "Study",       value: "M.Sc. Industrial Engineering, VŠB – TU Ostrava (exp. Jun 2027)" },
      { label: "Degree",      value: "B.E. Mechanical Engineering, KPR Institute of Engineering and Technology, Anna University (2024)" },
      { label: "Looking for", value: "Internships & graduate roles: process, quality, supply chain, CAD design" },
      { label: "Based in",    value: "Ostrava, Czech Republic" }
    ]
  },

  // The scrolling strip of tools
  marquee: ["SPC", "Cp / Cpk", "FMEA", "DMAIC", "Gage R&R", "GD&T", "Python", "Power BI", "Fusion 360", "CATIA V5", "Line balancing", "OpenCV"],

  // Experience & education, oldest first (the site shows newest first).
  // A line with when: "Now" is hidden from the list.
  career: [
    { when: "2020 – 2024",         title: "B.E. Mechanical",       org: "KPR Institute of Engineering and Technology", text: "SAE India electric four-wheeler design competition: CAD/CAM for vehicle subsystems." },
    { when: "Jul 2022 – Jun 2023", title: "R&D Intern",            org: "Kone Elevators, Chennai",                 text: "Safety door prototype development." },
    { when: "Aug 2024 – Jun 2025", title: "Quality & Production Engineer", org: "Sri Vigneshwaraa Pumps, Coimbatore", text: "20% pump shaft efficiency gain via CAD redesign. Designed fixtures. DMAIC project on final-inspection rejection rate, working under ISO 9001 procedures." },
    { when: "Sep 2025 →",          title: "M.Sc. Industrial Eng.", org: "VŠB – TU Ostrava",                        text: "Thesis: analysis of workpiece probe accuracy on CNC turning and milling machines and its use in manufacturing." },
    { when: "Now",                 title: "Next step",             org: "Czech Republic / EMEA",                   text: "Looking for a role in process, quality, supply chain or CAD design engineering." }
  ],

  // status: "live" (green), "progress" (amber), or any other short word (grey)
  // featured: true -> shown as the big card on top (use for one project)
  projects: [
    {
      featured: true,
      title: "Future Factories: robotic assembly cell study",
      kind: "Industrial data analysis · Python",
      status: "Phases 1–4 done",
      url: "https://github.com/karthickrahul/future-factories",
      text: "Data-driven study of a 4-robot assembly cell using 8 hours of open industrial sensor and camera data (Future Factories, University of South Carolina). Median cycle time **295 s**; over half of every cycle sits in two states. The undisturbed process is very stable (**Cpk 4.15** against an assumed 300 s target), yet **20%** of cycles run long because of disturbances. A validated SimPy model shows **+16%** output per shift from halving the conveyor/wait state.",
      tags: ["Time study", "SPC (I-MR, Cpk)", "Anomaly detection", "SimPy", "pandas", "Jupyter"],
      links: [{ label: "Project & results on GitHub", url: "https://github.com/karthickrahul/future-factories" }],
      modules: [
        { name: "Cycle-time study", detail: "State-time table, bottleneck Pareto, slow-cycle losses" },
        { name: "SPC", detail: "I-MR charts, capability, drift in the conveyor state" },
        { name: "Sensor fault detection", detail: "Gripper failure caught 15 s after it occurred, no false alarms" },
        { name: "Image data check", detail: "Fixed a 9.9 s camera/PLC clock offset; documented negative result" },
        { name: "Discrete-event simulation", detail: "Validated baseline (295.5 s vs 295.4 s measured), improvement scenarios" }
      ]
    },
    {
      title: "Factory Optimization Suite",
      kind: "Web app · Python + JS",
      status: "live",
      url: "https://karthickrahul.github.io/factory-optimization-suite/",   // clicking the project name opens this
      text: "A browser app recruiters and engineers can actually use. Paste your own process data and get control charts and capability indices, a balanced assembly line, or a simulated factory flow.",
      links: [
        { label: "Open live app", url: "https://karthickrahul.github.io/factory-optimization-suite/" },
        { label: "Source on GitHub", url: "https://github.com/karthickrahul/factory-optimization-suite" }
      ],
      modules: [
        { name: "SPC & process capability", detail: "Control charts, Cp / Cpk" },
        { name: "Assembly line balancing", detail: "Task assignment to stations, takt time" },
        { name: "Factory flow simulator", detail: "Throughput and bottlenecks" },
        { name: "Demand forecasting & inventory policy", detail: "In development" }
      ]
    },
    {
      title: "Defect inspection with YOLO",
      kind: "Computer vision",
      status: "live",
      url: "https://github.com/karthickrahul/-Manufacturing-dashboard/tree/main/cv-inspection",   // swap for the Netlify dashboard URL once deployed
      text: "YOLO11n steel-surface defect detector trained on the NEU-DET dataset: **98%** of defective parts flagged on 270 held-out images (mAP50 0.74), benchmarked against an SVM baseline. Feeds an SPC dashboard and a Monte Carlo inspection model; the EUR figures are simulated assumptions, not plant results.",
      tags: ["YOLO", "OpenCV", "SPC", "Python"],
      links: [{ label: "GitHub", url: "https://github.com/karthickrahul/-Manufacturing-dashboard/tree/main/cv-inspection" }]
    },
    {
      title: "Final-inspection rejection rate",
      kind: "Six Sigma · Shop floor",
      status: "DMAIC",
      text: "Live DMAIC project on centrifugal pump final inspection at Sri Vigneshwaraa Pumps: data collection, Gage R&R, Pareto and fishbone root-cause analysis, capability study and a control plan.",
      tags: ["Gage R&R", "Pareto", "Cp/Cpk", "Control plan"]
    },
    {
      title: "SPC & FMEA analytics",
      kind: "Quality tool",
      status: "Streamlit",
      text: "Dashboard with control charts, Cp/Cpk, an FMEA risk register and an 8D log.",
      tags: ["Python", "Streamlit", "FMEA", "8D"]
    },
    {
      title: "Workpiece probe accuracy",
      kind: "M.Sc. thesis",
      status: "progress",
      text: "Analysis of workpiece probe accuracy and its applications in manufacturing: measuring accuracy and probing time on the department's CNC turning and milling machines, then productivity and cost recommendations.",
      tags: ["Metrology", "CNC", "In-process measurement"]
    },
    {
      title: "Assembly rationalization",
      kind: "M.Sc. course",
      status: "Excel",
      text: "Current-state analysis of a 7-operation assembly process, a proposed future state, economics and sensitivity analysis.",
      tags: ["Work study", "Economics", "Excel"]
    }
  ],

  skills: [
    { title: "Quality",    items: ["SPC, Cp / Cpk", "FMEA, 8D", "DMAIC, Gage R&R", "Pareto, fishbone", "Control plans, ISO 9001"] },
    { title: "Design",     items: ["SolidWorks, Fusion 360", "CATIA V5, Creo, Solid Edge", "AutoCAD", "GD&T", "Fixture design, BOMs"] },
    { title: "Data",       items: ["Python, pandas, Matplotlib", "SimPy simulation, Jupyter", "Streamlit, FastAPI", "Power BI (DAX), Excel / VBA", "Git & GitHub"] },
    { title: "Production & supply chain", items: ["Demand & production forecasting", "Sales tracking & KPI reporting", "Line balancing", "CNC / VMC machining", "Additive manufacturing"] }
  ],

  credentials: [
    { tag: "Degree · 2027 exp.", title: "M.Sc. Industrial Engineering", text: "VŠB – Technical University of Ostrava" },
    { tag: "Degree · 2024",      title: "B.E. Mechanical Engineering",  text: "KPR Institute of Engineering and Technology, Anna University" },
    { tag: "Certificate",        title: "Power BI: Data Transformation with DAX", text: "Data modelling and KPI dashboards" },
    { tag: "Certificate",        title: "Lean Six Sigma Black Belt Specialization", text: "Plus a live DMAIC project on pump final inspection" }
  ],

  contact: {
    heading: "Open to process, quality, supply chain and CAD design roles",
    text: "Internships and graduate positions where I can apply SPC and capability studies, root-cause analysis (8D, DMAIC), line balancing, demand and production planning, and 3D CAD with GD&T. Based in Ostrava, available on-site or hybrid.",
    // the role chips shown in the contact panel
    roles: ["Process Engineering", "Quality Engineering", "Supply Chain & Production Planning", "CAD / Mechanical Design"]
  }
};
