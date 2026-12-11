
export interface Project {
  title: string;
  category: string;
  status: string;
  description: string;
  highlights?: string[];
  technologies: string[];
  stats?: {
    value: string;
    label: string;
  }[];
  linkedin?: string;
  github?: string;
  collaborationNote?: string;
}

export const projects: Project[] = [
  {
  title: 'TeleScope.ai — Egyptian Telecom Market Intelligence',
  category: 'Data Engineering & AI',
  status: 'Completed DEPI team project',
  
description:
  'An end-to-end telecom market intelligence platform that integrates Google Play reviews, telecom offers, and customer survey data across four Egyptian telecom providers. It combines a cloud-based data lake and an automated Bronze-to-Silver ETL pipeline with a Galaxy-schema PostgreSQL data warehouse. The platform also delivers AI-powered capabilities, including semantic review retrieval, hybrid offer recommendations, and a conversational AI assistant, through an interactive Streamlit application.',
  highlights: [
    'Building a Bronze-to-Silver ETL pipeline using Python, Pandas, Apache Airflow, and Azure Blob Storage, integrating 617K+ reviews, 306 telecom offers, and 129 customer survey responses',
  'Designing a Galaxy-schema data warehouse in Azure PostgreSQL with 10 dimension tables, 5 fact tables, and 15 Gold SQL views',
  'Developing AI-powered capabilities including RAG-based review retrieval, hybrid telecom offer recommendations, and an LLM assistant with function calling'
  ],
  technologies: [
    'Python',
    'Pandas',
    'SQL',
    'PostgreSQL',
    'Azure Blob Storage',
    'Apache Airflow',
    'Docker',
    'Data Lake',
    'Data Warehousing',
    'Galaxy Schema',
    'ETL',
    'Streamlit',
    'RAG',
    'pgvector',
    'Multilingual E5',
    'Groq API',
    'BeautifulSoup',
    'Selenium',
    'Web Scraping'
  ],
    stats: [
      { value: '617K+', label: 'Reviews' },
      { value: '15', label: 'Gold Views' },
      { value: '6', label: 'App Modules' },
    ],

    github: 'https://github.com/mostafaabdelkader1045/TeleScope',
  collaborationNote:
    'Developed collaboratively as part of the DEPI Data Engineering track.'
},

  
  {
    title: 'FIFA Players — Machine Learning',
    category: 'Data Science & Machine Learning',
    status: 'Completed academic / team project',
    description:
      'An end-to-end machine learning project using FIFA player data to predict player market value and classify performance tiers. The project combines preprocessing, feature engineering, model comparison, and ensemble learning in an interactive prediction application.',
    highlights: [
      'Predicting player performance tiers and market value',
      'Building and comparing classification and regression models',
      'Using stacking ensembles and hyperparameter tuning',
      'Creating an interactive Streamlit app with visualizations and prediction inputs',
    ],
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Matplotlib', 
      'Seaborn', 
      'Plotly', 
      'Scikit-learn',
      'Streamlit',
      'Feature Engineering',
      'GridSearch',
      'Ensemble Learning',
    ],
    linkedin: 'https://lnkd.in/p/e4ZRPc6z',
    github: 'https://github.com/Ahmed-Ehab233/Football-Player-Prediction-app',
    collaborationNote:
      'University team project, with a leading role in the project.',
  },
  {
    title: 'Churn & Revenue Risk Analysis',
    category: 'Data Analytics / Business Intelligence',
    status: 'Completed project',
    description:
      'A Power BI project exploring customer churn and its financial impact through two connected dashboards: Customer Churn Overview and Customer Revenue & Churn Risk. The analysis turns customer data into KPIs and visual insights that help investigate churn patterns and revenue at risk.',
    highlights: [
      'Analyzing customer churn patterns and affected customer groups',
      'Exploring the relationship between churn and revenue',
      'Highlighting revenue potentially at risk',
      'Creating DAX measures, KPIs, and interactive slicers',
    ],
    technologies: [
      'Power BI',
      'DAX',
      'KPI Design',
      'Data Analysis',
      'Data Visualization',
      'Business Intelligence',
    ],
    linkedin: 'https://lnkd.in/p/eWrZxww9',
    github: '',
    collaborationNote:
      'Focused on answering business questions and communicating insights, not just presenting charts.',
  },
  {
    title: 'Hotel Bookings System',
    category: 'Database',
    status: 'Completed academic / team project',
    description:
      'A hotel reservation and service-management system built as a team project. It combines a relational MySQL database, a web interface, and a PHP backend to support customer bookings and service orders alongside administrative management.',
    highlights: [
      'Designing an ERD and relational database schema',
      'Supporting customer registration, room booking, and cancellations',
      'Managing service orders and customer requests',
      'Providing administrative management of bookings, customers, and rooms',
    ],
    technologies: [
      'MySQL',
      'SQL',
      'PHP',
      'HTML',
      'CSS',
      'JavaScript',
      'Database Design',
    ],
    linkedin: 'https://lnkd.in/p/egQNgUhD',
    github: '',
    collaborationNote:
      'Built collaboratively as part of a university team project.',
  },
  {
    title: 'Employees Data Analysis Dashboard',
    category: 'Data Analytics / Business Intelligence',
    status: 'Completed project',
    description:
      'An employee data analysis dashboard presenting workforce metrics across departments, locations, job titles, experience levels, salaries, gender, and education. The dashboard combines key performance indicators, interactive filters, and visualizations to explore workforce distribution and salary-related patterns.',
    highlights: [
      'Summarizing workforce metrics through KPI cards',
      'Comparing employee distribution across departments and locations',
      'Exploring salary patterns across experience levels',
      'Visualizing workforce demographics and education levels',
      'Using interactive filters to explore employee data',
    ],
    technologies: [
      'Excel',
      'Data Visualization',
      'Dashboard Design',
      'KPI Design',
    ],
    linkedin: 'https://lnkd.in/p/eekAMsgM'
  },
  


];
