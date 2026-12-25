import mfg from "@/assets/manufacturing-dashboard.webp.asset.json";
import aw1 from "@/assets/adventure-works-view-1.webp.asset.json";
import aw2 from "@/assets/adventure-works-view-2.webp.asset.json";
import aw3 from "@/assets/adventure-works-view-3.webp.asset.json";
import nasscom from "@/assets/cert-nasscom-data-analyst.jpg.asset.json";
import nasscomScore from "@/assets/cert-nasscom-score-sheet.jpg.asset.json";
import digital101 from "@/assets/cert-digital-101.jpg.asset.json";
import excelr from "@/assets/cert-excelr.jpg.asset.json";
import aivariant from "@/assets/cert-aivariant.jpg.asset.json";
import codtech from "@/assets/cert-codtech.jpg.asset.json";
import resume from "@/assets/resume.pdf.asset.json";

export type Media = {
  src: string;
  alt: string;
  title: string;
  width: number;
  height: number;
};

export const profile = {
  name: "Jangam Ramesh",
  role: "Data Analyst",
  location: "Bengaluru, Karnataka, India",
  phone: "+91 6300873540",
  phoneHref: "tel:+916300873540",
  email: "rameshjangam781@gmail.com",
  linkedin: "https://www.linkedin.com/in/jangam-ramesh-435278365",
  /** Set to the GitHub profile URL once it is provided. */
  github: null as string | null,
  /** Set to the resume PDF URL once the final resume is uploaded. */
  resumeUrl: resume.url as string | null,
  /** Set to the profile photo URL once it is provided. */
  photo: null as string | null,
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certifications" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export const typedRoles = [
  "Data Analyst",
  "SQL Developer",
  "Power BI Developer",
  "Data Visualization Enthusiast",
];

export type Project = {
  slug: string;
  number: string;
  title: string;
  description: string;
  technologies: string[];
  tasks: string[];
  workHeading: string;
  work: string[];
  questions: string[];
  workflow: { step: string; detail: string }[];
  kpis: string[];
  visualizations: string[];
  insights: string[];
  insightsNote: string;
  gallery: Media[];
};

export const projects: Project[] = [
  {
    slug: "manufacturing-analytics-dashboard",
    number: "01",
    title: "Manufacturing Analytics Dashboard",
    description:
      "Developed an interactive Manufacturing Performance Dashboard to analyze production operations and monitor key manufacturing performance indicators.",
    technologies: ["Power BI", "SQL", "Microsoft Excel"],
    tasks: [
      "Production vs. processed quantity tracking",
      "Rejection and wastage monitoring",
      "Department, employee and machine analysis",
      "Interactive slicer-driven filtering",
    ],
    workHeading: "Project Objectives",
    work: [
      "Analyze manufacturing and processed quantities.",
      "Monitor rejected and wastage quantities.",
      "Evaluate rejection percentage.",
      "Compare manufacturing and rejection trends.",
      "Analyze department-wise manufacturing performance.",
      "Identify employee-wise rejection quantities.",
      "Evaluate machine-wise rejection performance.",
      "Monitor delivery periods and buyer performance.",
    ],
    questions: [
      "How much is manufactured and processed across the year?",
      "How much output is rejected or wasted, and what is the rejection percentage?",
      "How do manufacturing and rejection quantities move month by month?",
      "Which departments, employees and machines account for the most rejections?",
      "How does performance differ by delivery period and buyer?",
    ],
    workflow: [
      { step: "Prepare", detail: "Organised work-order data in Microsoft Excel and SQL for analysis." },
      { step: "Model", detail: "Loaded the data into Power BI and defined measures for the core KPIs." },
      { step: "Visualize", detail: "Built trend, comparison and ranking visuals for production and rejections." },
      { step: "Interact", detail: "Added slicers for Month, Delivery Period, Buyer, Employee and Department." },
    ],
    kpis: [
      "Total Manufacture Quantity",
      "Processed Quantity",
      "Rejected Quantity",
      "Wastage Quantity",
      "Rejection Percentage",
    ],
    visualizations: [
      "Production Comparison Trend",
      "Manufacture vs Rejected",
      "Department-wise Manufacture vs Rejected",
      "Employee-wise Rejected Quantity",
      "Machine-wise Rejected Quantity",
      "Interactive filters for Month, Delivery Period, Buyer, Employee and Department",
    ],
    insights: [
      "The dashboard reports a 0.99% rejection rate against 49.8M manufactured units for FY 2015 across 10,000 work orders.",
      "Machine MC101 records the highest rejected quantity among the top 10 machines, followed by MC102.",
      "Among employees, Siva Krishna shows the highest rejected quantity on the employee-wise chart.",
      "Machining and Assembly & Pack carry the largest manufacture quantities by department.",
    ],
    insightsNote: "Read directly from the dashboard screenshot.",
    gallery: [
      {
        src: mfg.url,
        alt: "Manufacturing Performance Dashboard with KPI cards, production trends, department, employee and machine rejection charts",
        title: "Manufacturing Performance Dashboard",
        width: 1672,
        height: 941,
      },
    ],
  },
  {
    slug: "adventure-works-sales-analysis",
    number: "02",
    title: "Adventure Works Sales Analysis",
    description:
      "Performed comprehensive sales and profitability analysis using the Adventure Works dataset. Cleaned and transformed raw datasets, integrated multiple tables, developed a star schema data model, and created interactive dashboards to evaluate business performance.",
    technologies: ["Microsoft Excel", "SQL", "Power BI", "Tableau"],
    tasks: [
      "Data cleaning with Power Query",
      "Star schema data modeling",
      "SQL views, CTEs and window functions",
      "Sales and profitability dashboards",
    ],
    workHeading: "Project Activities",
    work: [
      "Imported and cleaned multiple datasets.",
      "Used Power Query for data preparation.",
      "Removed duplicates and handled missing values.",
      "Appended sales fact tables.",
      "Merged product, category, and subcategory tables.",
      "Created a star schema data model.",
      "Developed calculated columns and analytical measures.",
      "Created SQL views using joins and unions.",
      "Used SQL aggregation, CTEs, and window functions.",
      "Analyzed sales, profit, production cost, customers, products, and regional performance.",
      "Developed interactive dashboards.",
    ],
    questions: [
      "How do total sales, orders, profit and production cost compare overall?",
      "Which countries and regions contribute most to sales and profit?",
      "Which products and customers rank in the top 10?",
      "How do sales and profit change by year, quarter and month?",
    ],
    workflow: [
      { step: "Clean", detail: "Imported the raw tables, removed duplicates and handled missing values in Power Query." },
      { step: "Integrate", detail: "Appended the sales fact tables and merged product, category and subcategory tables." },
      { step: "Model", detail: "Built a star schema with calculated columns and analytical measures." },
      { step: "Query", detail: "Created SQL views with joins and unions, and used aggregation, CTEs and window functions." },
      { step: "Visualize", detail: "Developed interactive dashboards for sales, profit, customers, products and regions." },
    ],
    kpis: [
      "Total Sales",
      "Total Orders",
      "Total Profit",
      "Production Cost",
      "Average Sales",
      "Average Profit",
    ],
    visualizations: [
      "Sales by Country",
      "Top 10 Products",
      "Top 10 Customers",
      "Profit by Region",
      "Year-wise Sales",
      "Year-wise Profit",
      "Quarter-wise Profit",
      "Monthly Sales Trends",
    ],
    insights: [
      "2013 stands out as the strongest sales year in each dashboard view.",
      "Australia leads the sales territory regions on the regional charts.",
      "Mountain-200 bike models dominate the top products ranking.",
      "Q4 shows the highest quarterly sales in the quarter breakdowns.",
    ],
    insightsNote:
      "Read directly from the dashboard screenshots. The screenshots are separate dashboard versions, so their KPI values differ and are shown as-is.",
    gallery: [
      {
        src: aw1.url,
        alt: "Adventure Works Sales Dashboard with KPI cards, sales by region, yearly sales and profit comparisons",
        title: "Adventure_Works Sales Dashboard",
        width: 1143,
        height: 669,
      },
      {
        src: aw2.url,
        alt: "Adventure Works Sales Dashboard showing region performance, product performance, yearly and quarterly sales",
        title: "Adventure Works Sales Dashboard",
        width: 1585,
        height: 793,
      },
      {
        src: aw3.url,
        alt: "Adventure Works Dashboard with top 10 products, top 10 customers, sales by country and profit charts",
        title: "Adventure Works Dashboard (Group 6)",
        width: 1273,
        height: 538,
      },
    ],
  },
];

export type Certificate = {
  id: string;
  title: string;
  organization: string;
  details: { label: string; value: string }[];
  gold?: boolean;
  images: Media[];
};

export const certificates: Certificate[] = [
  {
    id: "nasscom-data-analyst",
    title: "Certificate Program in Data Analyst",
    organization: "NASSCOM IT-ITeS SSC / FutureSkills Prime",
    gold: true,
    details: [
      { label: "Category", value: "Gold" },
      { label: "Score", value: "84%" },
      { label: "Date of Issue", value: "02 November 2026" },
      { label: "Year", value: "2026" },
    ],
    images: [
      {
        src: nasscom.url,
        alt: "NASSCOM FutureSkills Prime Gold certificate for the Certificate Program in Data Analyst awarded to Jangam Ramesh",
        title: "Certificate Program in Data Analyst",
        width: 1754,
        height: 1241,
      },
      {
        src: nasscomScore.url,
        alt: "NASSCOM certificate details and assessment score sheet showing a total of 84%",
        title: "Certificate Details and Assessment Score",
        width: 1754,
        height: 1241,
      },
    ],
  },
  {
    id: "digital-101",
    title: "Digital 101",
    organization: "NASSCOM IT-ITeS SSC / FutureSkills Prime",
    details: [
      { label: "Date of Issue", value: "21 October 2026" },
      { label: "Year", value: "2026" },
    ],
    images: [
      {
        src: digital101.url,
        alt: "NASSCOM FutureSkills Prime Certificate of Participation for Digital 101 awarded to Jangam Ramesh",
        title: "Digital 101",
        width: 1755,
        height: 1241,
      },
    ],
  },
  {
    id: "excelr",
    title: "Certificate of Excellence – Data Analyst Programme",
    organization: "ExcelR",
    details: [{ label: "Date of Completion", value: "15 October 2026" }],
    images: [
      {
        src: excelr.url,
        alt: "ExcelR Certificate of Excellence for the Data Analyst programme awarded to Jangam Ramesh",
        title: "Certificate of Excellence – Data Analyst Programme",
        width: 1242,
        height: 1756,
      },
    ],
  },
  {
    id: "aivariant",
    title: "Data Analyst Internship Certificate",
    organization: "AIVariant",
    details: [{ label: "Duration", value: "18 August 2026 – 18 November 2026" }],
    images: [
      {
        src: aivariant.url,
        alt: "AIVariant Certificate of Internship for the Data Analyst internship project awarded to Jangam Ramesh",
        title: "Data Analyst Internship Certificate",
        width: 1241,
        height: 1755,
      },
    ],
  },
  {
    id: "codtech",
    title: "Certificate of Internship – Internet of Things",
    organization: "CODTECH IT Solutions",
    details: [{ label: "Duration", value: "12 May 2025 – 27 June 2025" }],
    images: [
      {
        src: codtech.url,
        alt: "CODTECH IT Solutions Certificate of Internship Experience in Internet of Things awarded to Jangam Ramesh",
        title: "Certificate of Internship – Internet of Things",
        width: 720,
        height: 1021,
      },
    ],
  },
];

export const experience = [
  {
    title: "Data Analyst Internship",
    organization: "AIVariant",
    type: "Internship",
    duration: "18 August 2026 – 18 November 2026",
    description:
      "Completed a Data Analyst internship project involving practical exposure to data analytics activities.",
    certificateId: "aivariant",
  },
  {
    title: "Data Analytics Training",
    organization: "ExcelR, Bengaluru",
    type: "Professional Training",
    duration: "June 2026 – October 2026",
    description:
      "Completed practical training in Excel, SQL, Power BI, Python, and data analytics. Practiced data cleaning, data preparation, SQL querying, dashboard development, and analytical techniques.",
    certificateId: "excelr",
  },
  {
    title: "IoT Internship",
    organization: "CODTECH IT Solutions",
    type: "Internship",
    duration: "12 May 2025 – 27 June 2025",
    description:
      "Completed an internship with training in Internet of Things (IoT), gaining exposure to IoT-related concepts and applications.",
    certificateId: "codtech",
  },
];

export const education = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    branch: "Electronics and Communication Engineering (ECE)",
    college: "Chadalawada Ramanamma Engineering College, Tirupati",
    duration: "September 2023 – May 2026",
  },
  {
    degree: "Diploma",
    branch: "Electronics and Communication Engineering (ECE)",
    college: "Sir C.V. Raman Institute of Technology and Sciences, Tadipatri",
    duration: "July 2020 – April 2023",
  },
];

export const skillCategories = [
  {
    title: "Data Analytics & BI",
    skills: ["Microsoft Excel", "Power BI", "Tableau", "Power Query", "Power Pivot"],
  },
  { title: "Database & Programming", skills: ["SQL", "MySQL", "Python"] },
  { title: "Python Libraries", skills: ["Pandas", "NumPy", "Matplotlib"] },
  {
    title: "Core Analytical Skills",
    skills: [
      "Data Cleaning",
      "Data Transformation",
      "Exploratory Data Analysis",
      "Data Visualization",
      "Dashboard Development",
      "KPI Reporting",
      "Data Modeling",
      "Statistical Analysis",
    ],
  },
];

export const skillDetails = [
  {
    name: "Excel",
    items: ["PivotTables", "Lookup Functions", "Logical Functions", "Charts", "Conditional Formatting", "Data Validation"],
  },
  {
    name: "SQL",
    items: ["Joins", "Aggregations", "GROUP BY", "Subqueries", "CTEs", "Views", "Window Functions"],
  },
  {
    name: "Power BI",
    items: ["Power Query", "DAX", "Measures", "Data Modeling", "KPIs", "Bookmarks", "Interactive Dashboards"],
  },
  {
    name: "Tableau",
    items: ["Filters", "Parameters", "Calculated Fields", "Sets", "Groups", "Joins", "Visualizations"],
  },
  { name: "Python", items: ["Core Python", "Pandas", "NumPy", "Matplotlib"] },
];

export const strengths = [
  {
    title: "Analytical Thinking",
    text: "I break complex datasets into clear questions and look for the patterns that explain business performance.",
  },
  {
    title: "Problem Solving",
    text: "I approach each problem methodically, from cleaning the data to choosing the right query, model and visual.",
  },
  {
    title: "Continuous Learning",
    text: "I keep building my skills through training, certifications and hands-on projects across new tools and techniques.",
  },
  {
    title: "Data-Driven Decision Making",
    text: "I focus on KPIs and dashboards that make findings easy to understand and act on.",
  },
];
