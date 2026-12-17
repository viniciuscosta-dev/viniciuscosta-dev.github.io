import { Icons } from "@/components/icons";
import { Award, FileText, GraduationCap, House, Medal, Trophy } from "lucide-react";
import { Python } from "@/components/ui/svgs/python";
import { Docker } from "@/components/ui/svgs/docker";

export const DATA = {
  name: "Vinicius Costa",
  fullName: "Vinicius Oliveira da Costa",
  initials: "VC",
  title: "Data Scientist · Machine Learning · Python · LLMs",
  url: "https://viniciuscosta-dev.github.io",
  location: "Rio de Janeiro, Brazil",
  // Hero sentence
  tagline:
    "Data scientist building practical AI, from exploratory analysis with Pandas to neural networks in PyTorch and LLM applications.",
  // Short bio: meta description / social previews
  description:
    "PhD candidate in Computer Science at PUC-Rio, building machine learning and deep learning models for real-world problems, from time series forecasting to medical computer vision.",
  summary:
    "I'm a PhD candidate in Computer Science at PUC-Rio, with an M.Sc. in Applied Mathematics and a B.Sc. in Mathematics. For more than 4 years I've worked on applied ML research with [Petrobras](/#work) and [INCA](/#work): forecasting Amazon deforestation with LSTM and LightGBM, predicting oil flow rates, and now analyzing swallowing videofluoroscopy exams with CLIP and keypoint regression. I enjoy turning solid math into models that work on real, messy data, and I'm looking for a Data Scientist role in industry.\n\n**Languages:** Portuguese (native) · English (advanced) · Spanish (intermediate)",
  // TODO: replace the generated placeholder public/me.jpg with the real photo
  avatarUrl: "/me.jpg",
  ogImage: "/og_image.png",
  sections: {
    about: { order: 1, enabled: true, heading: "About" },
    work: { order: 2, enabled: true, heading: "Work Experience", presentLabel: "Present" },
    teaching: { order: 3, enabled: true, heading: "Teaching" },
    education: { order: 4, enabled: true, heading: "Education" },
    skills: { order: 5, enabled: true, heading: "Skills" },
    projects: {
      order: 6, enabled: true,
      label: "My Projects",
      heading: "Check out my latest work",
      text: "A selection of data science and software projects, most of them built with colleagues during my graduate courses at PUC-Rio.",
    },
    publications: {
      order: 7, enabled: true,
      label: "Publications & Awards",
      heading: "Publications & Awards",
      text: "Research output, awards and scholarships from my academic path.",
    },
    // Template photo gallery: disabled (no photos)
    photos: {
      order: 9, enabled: false,
      heading: "Photos",
    },
    contact: {
      order: 8, enabled: true,
      label: "Contact",
      heading: "Get in Touch",
      text: "Want to talk about a data science role or a research collaboration? Email me at [viniciuscosta0300@gmail.com](mailto:viniciuscosta0300@gmail.com) or reach out on [LinkedIn](https://www.linkedin.com/in/vinicius-oliveira-da-costa-09966b210/).",
    },
  },
  photos: [] as readonly { src: string; alt: string }[],
  skills: [
    {
      category: "Languages",
      items: [
        { name: "Python", icon: Python },
        { name: "C/C++" },
        { name: "Julia" },
      ],
    },
    {
      category: "Machine Learning",
      items: [
        { name: "scikit-learn" },
        { name: "LightGBM" },
        { name: "Time Series Forecasting" },
      ],
    },
    {
      category: "Deep Learning",
      items: [
        { name: "PyTorch" },
        { name: "TensorFlow" },
        { name: "Keras" },
        { name: "LSTM" },
        { name: "CLIP" },
      ],
    },
    {
      category: "Data & Computer Vision",
      items: [
        { name: "Pandas" },
        { name: "OpenCV" },
        { name: "NLTK" },
        { name: "Data Visualization" },
      ],
    },
    {
      category: "Software & Tools",
      items: [
        { name: "FastAPI" },
        { name: "SQLite" },
        { name: "Docker", icon: Docker },
        { name: "Git" },
        { name: "Jenkins" },
        { name: "LaTeX" },
      ],
    },
  ],
  // Blog link hidden for now; the /blog route still builds with an empty list.
  navbar: [
    { href: "/", icon: House, label: "Home" },
  ],
  contact: {
    email: "viniciuscosta0300@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/viniciuscosta-dev",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/vinicius-oliveira-da-costa-09966b210/",
        icon: Icons.linkedin,
        navbar: true,
      },
      Lattes: {
        name: "Lattes (academic CV)",
        url: "http://lattes.cnpq.br/4764002150279878",
        icon: GraduationCap,
        navbar: true,
      },
      Email: {
        name: "Send Email",
        url: "mailto:viniciuscosta0300@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
      // TODO: add public/Vinicius-Costa-Resume.pdf, then set navbar: true to show this link
      Resume: {
        name: "Resume (PDF)",
        url: "/Vinicius-Costa-Resume.pdf",
        icon: FileText,
        navbar: false,
      },
    },
  },

  // Institution logos: no free-to-use official logo files, so `logoText`
  // renders a neutral circle with the institution's initials.
  work: [
    {
      company: "Tecgraf/PUC-Rio · Petrobras project",
      title: "Researcher and Developer, Cronos Team (Gedi Group)",
      logoText: "PUC",
      start: "Jan 2026",
      end: undefined,
      description:
        "- Developing optimization solutions for paint plan scheduling on offshore oil platforms (PhD scholarship).",
    },
    {
      company: "Tecgraf/PUC-Rio · in partnership with INCA",
      title: "AI Researcher, Computer Vision",
      logoText: "PUC",
      start: "Jan 2025",
      end: undefined,
      description:
        "- Classifying and identifying abnormalities in swallowing videofluoroscopy videos with CLIP (multimodal contrastive model).\n- Building keypoint regression models for videofluoroscopy exams (PhD research topic).",
    },
    {
      company: "LPMAC, PUC-Rio · Petrobras laboratory",
      title: "Machine Learning Researcher",
      logoText: "PUC",
      start: "Mar 2022",
      end: "Sep 2024",
      description:
        "- Multi-step forecasting of Amazon deforestation using INPE data with autoregressive models, LSTM and LightGBM (M.Sc. thesis).\n- Oil flow rate prediction in porous media with decision trees and gradient boosting on synthetic data.",
    },
  ],
  teaching: [
    {
      company: "PUC-Rio",
      title: "Teaching Internship, Intro to Discrete Mathematics",
      logoText: "PUC",
      start: "Mar 2024",
      end: "Jul 2024",
      description: "Taught a course of about 25 undergraduate students.",
    },
    {
      company: "PUC-Rio",
      title: "Teaching Assistant, Discrete Mathematics and Multivariable Calculus I",
      logoText: "PUC",
      start: "2020",
      end: "2022",
      description:
        "- Discrete Mathematics, 2022 (about 40 students).\n- Multivariable Calculus I, 2020.",
    },
    {
      company: "Sou-CTC, PUC-Rio",
      title: "Intern",
      logoText: "PUC",
      start: "Aug 2020",
      end: "Sep 2021",
      description: "Supported faculty and created content for the online learning platform.",
    },
  ],
  education: [
    {
      school: "PUC-Rio",
      href: "https://www.puc-rio.br",
      degree: "Ph.D. in Computer Science",
      logoText: "PUC",
      start: "Aug 2024",
      end: "Present",
      description:
        "Research in Deep Learning and computer vision for medical video. Advisor: Prof. Paulo Ivson.",
    },
    {
      school: "PUC-Rio",
      href: "https://www.puc-rio.br",
      degree: "M.Sc. in Applied Mathematics",
      logoText: "PUC",
      start: "Mar 2023",
      end: "Sep 2024",
      description:
        "Thesis: \"Multistep Forecast Amazon Deforestation using Regression and Recurrent Neural Network Approaches\".",
    },
    {
      school: "PUC-Rio",
      href: "https://www.puc-rio.br",
      degree: "B.Sc. in Mathematics",
      logoText: "PUC",
      start: "Mar 2019",
      end: "Dec 2022",
      description: "",
    },
  ],
  // TODO: project cover images (1200 x 675 px) in public/projects/; empty image = neutral placeholder
  projects: [
    {
      title: "Stock Sentiment Analysis",
      href: "https://github.com/viniciuscosta-dev/stock-sentiment-analysis",
      // TODO: add project metric
      description:
        "Predicts US stock market trends by combining news sentiment analysis (VADER) with LSTM neural networks, then uses the signals to rebalance a portfolio to maximize returns. News data collected via web scraping. Co-developed with [PHamacher](https://github.com/PHamacher) for a PhD course at PUC-Rio.",
      technologies: ["Python", "BeautifulSoup", "NLTK (VADER)", "Keras", "LSTM", "Pandas"],
      links: [
        {
          type: "Source",
          href: "https://github.com/viniciuscosta-dev/stock-sentiment-analysis",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "VideoML Editor (VideoAnnotator)",
      href: "https://github.com/viniciuscosta-dev/VideoAnnotator",
      description:
        "Desktop application that helps clinicians assess swallowing videofluoroscopy exams (VFSS) using the ASPEKT method. Supports frame-by-frame navigation and on-image annotations (points, lines, angles and masks), and exports binary masks for machine learning pipelines. Proof of concept, not clinically validated. Co-developed with [caioseda](https://github.com/caioseda) for a PhD course at PUC-Rio.",
      technologies: ["Python", "PySide6 (Qt6)", "pytest"],
      links: [
        {
          type: "Source",
          href: "https://github.com/viniciuscosta-dev/VideoAnnotator",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Sports Betting Odds Analysis",
      href: "https://github.com/viniciuscosta-dev/sports-betting-odds-analysis",
      // TODO: add project metric
      description:
        "Data analysis and visualization of betting odds across 7 sports (soccer, basketball, baseball, handball, hockey, tennis and volleyball), using data scraped from BetExplorer. Explores which sports, leagues and bookmakers have the most favorites, upsets and highest margins, how simple strategies (always betting on the favorite or the underdog) would perform, and how correlated odds are across bookmakers. Co-developed with [PHamacher](https://github.com/PHamacher) for a Data Visualization course at PUC-Rio.",
      technologies: ["Python", "Selenium", "BeautifulSoup", "Pandas", "Jupyter", "Julia", "SQLite"],
      links: [
        {
          type: "Source",
          href: "https://github.com/viniciuscosta-dev/sports-betting-odds-analysis",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Finance Manager",
      href: "https://github.com/viniciuscosta-dev/FinanceManager",
      description:
        "Windows desktop app that tracks an investment portfolio with near real-time quotes and records monthly income and expenses. Fully local: no login, cloud or sync. Money values are always computed with `Decimal`. Built with a React frontend and a local FastAPI backend running as a sidecar.",
      technologies: ["Tauri 2", "React", "TypeScript", "Tailwind", "FastAPI", "SQLAlchemy", "SQLite"],
      links: [
        {
          type: "Source",
          href: "https://github.com/viniciuscosta-dev/FinanceManager",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
  ],
  publications: [
    {
      title: "Poster: \"Machine learning techniques applied on oil flow rate prediction in porous media\"",
      kind: "Publication",
      dates: "2023",
      location: "CNMAC (Brazilian Congress of Applied and Computational Mathematics)",
      description: "Costa, V. C.; Caseri, A. N.; Pesco, S.",
      icon: FileText,
      links: [],
    },
    {
      title: "1st place, EngMakers Demo Day 2019",
      kind: "Award",
      dates: "2019",
      location: "SIEng, PUC-Rio",
      description: "Assistive tool for visually impaired people.",
      icon: Trophy,
      links: [],
    },
    {
      title: "Scholarships",
      kind: "Scholarship",
      dates: "2019 – 2024",
      location: "PUC-Rio",
      description:
        "CNPq/Petrobras (2023–2024, M.Sc.); Arquimedes (2019–2022) and Prêmio (2020–2022) for academic performance at PUC-Rio.",
      icon: Award,
      links: [],
    },
    {
      title: "Olympiads",
      kind: "Award",
      dates: "2015 – 2018",
      location: "",
      description:
        "Gold, Brazilian Geography Olympiad (2018); Silver (2018) and Bronze (2017), Brazilian Astronomy Olympiad; Gold, Rio de Janeiro Youth Robotics Tournament (2015).",
      icon: Medal,
      links: [],
    },
  ],
} as const;
