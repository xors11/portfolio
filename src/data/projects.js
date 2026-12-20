export const featuredProjects = [
  {
    id: 'fitzer',
    number: '01',
    title: 'Fitzer',
    category: 'AI & Computer Vision',
    description:
      "An AI-powered fitness and posture assessment platform built for personalized training and nutrition guidance. Idea shortlisted at E-Summit '26, IIT Bombay.",
    features: [
      'AI-powered posture assessment',
      'Real-time exercise feedback',
      'BMI-based recommendations',
      'Personalized fitness & dietary guidance',
      'Integrated AI chatbot',
    ],
    tech: 'React.js · JavaScript · Pandas · NumPy · Scikit-learn',
    liveUrl: 'https://fitzer-three.vercel.app/',
    liveHost: 'fitzer-three.vercel.app',
    imagePath: '/images/projects/fitzer.webp',
    imageSrcSet: '/images/projects/fitzer-768.webp 768w, /images/projects/fitzer.webp 1899w',
    imageSizes: '(max-width: 1023px) calc(100vw - 40px), 62vw',
    imageWidth: 1899,
    imageHeight: 946,
    aspectClass: 'aspect-[1899/946]',
    imageAlt: 'Fitzer web app landing page showing Create Your Dream Body hero and dumbbells',
    note: "Idea shortlisted at E-Summit '26, IIT Bombay",
    align: 'right', // image right, text left
  },
  {
    id: 'ocean-blue',
    number: '02',
    title: 'Ocean Blue',
    category: 'Marine Intelligence & Data Visualization',
    description:
      'An Ocean Data Explorer visualizing sea conditions, fisheries health, and cyclone risks across the North Indian Ocean with geospatial layers and 3D context.',
    features: [
      'Interactive 3D globe',
      'Real-time marine conditions',
      'Geospatial visualization',
      'Fisheries intelligence',
      'Cyclone monitoring & historical analysis',
    ],
    tech: 'React · Tailwind CSS · Three.js · JavaScript · Pandas',
    liveUrl: 'https://marine-project.vercel.app/',
    liveHost: 'marine-project.vercel.app',
    imagePath: '/images/projects/ocean-blue.webp',
    imageSrcSet: '/images/projects/ocean-blue-768.webp 768w, /images/projects/ocean-blue.webp 1918w',
    imageSizes: '(max-width: 1023px) calc(100vw - 40px), 66vw',
    imageWidth: 1918,
    imageHeight: 951,
    aspectClass: 'aspect-[1918/951]',
    imageAlt: 'Ocean Blue Data Explorer showing the 3D North Indian Ocean cyclone globe and marine dashboard',
    note: 'Ocean Data Explorer focused on the North Indian Ocean basin.',
    align: 'left', // mirrored: image left bleeding off screen edge
  },
];

export const moreWork = [
  {
    number: '03',
    title: 'Generative AI Media Platform',
    line: 'Image & video generation contributions during my Symbiosys Technologies internship — part-time offer received.',
    tech: 'Python · Generative AI · Git',
    imagePath: null,
  },
  {
    number: '04',
    title: 'Sales Forecasting',
    line: '3M+ rows, 20 time-based features, R² 0.981 using Linear Regression and Random Forest.',
    tech: 'Python · Pandas · NumPy · Scikit-learn',
    imagePath: null,
  },
  {
    number: '05',
    title: 'Support Ticket Classifier',
    line: 'Automated NLP routing deployed on Streamlit — ~86% classification accuracy.',
    tech: 'Python · NLP · NLTK · Scikit-learn · Streamlit',
    imagePath: null,
  },
  {
    number: '06',
    title: 'AI Resume Screening',
    line: 'Automated IT recruitment resume classification built with Logistic Regression.',
    tech: 'Python · NLP · Scikit-learn · Logistic Regression',
    imagePath: null,
  },
];
