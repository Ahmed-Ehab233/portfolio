// Personal information — edit this to change your name, headline, and about text.
// What it controls: Hero section (name + headline), About section, and the footer.
// When to edit: when your name, headline, or about-me text changes.

export interface PersonalInfo {
  name: string;
  headline: string;
  tagline: string;
  about: string[];
  careerDirection: string[];
  studyStatus: string;
  resumeUrl: string; // Leave '' to fall back to scrolling to the contact section
}

export const personal: PersonalInfo = {
  name: 'Ahmed Ehab',
  headline: 'Aspiring Data Scientist & Data Engineer',
  tagline: 'Transforming Raw Data into Actionable Insights & Robust Pipelines',
  resumeUrl: 'https://drive.google.com/file/d/1Sjx9AhNElwsf2YxJSp9Fa9fgTx5ahKM0/view?usp=sharing',
about: [
  "I'm a Computer Science and Data Science student at Alexandria University, mainly interested in Data Engineering, with a strong interest in Data Science.",

  "I enjoy exploring the technical side of things and learning how different technologies work together. I prefer learning through practice, whether that's experimenting with new tools, building projects, or solving problems along the way.",

  "Through hands-on training and academic projects, I've worked with Python, SQL, ETL pipelines, and data warehouses. I've also explored machine learning and data visualization.",

  "I'm currently looking for internship and freelance opportunities where I can apply what I've learned, gain practical experience, and continue growing."
],
  careerDirection: [
    'Understand real-world data problems.',
    'Clean, prepare, and analyze datasets.',
    'Extract meaningful insights.',
    'Create useful visualizations and dashboards.',
    'Develop machine learning models.',
    'Understand and build data pipelines.',
    'Connect technical data work with business questions.',
  ],
  studyStatus:
    'I am a Data Science student passionate about turning complex datasets into clear business value, building predictive models, and expanding into modern data engineering workflows.',
};
