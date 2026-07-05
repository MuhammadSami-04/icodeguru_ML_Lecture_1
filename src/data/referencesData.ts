export interface ReferenceItem {
  category: 'books' | 'courses' | 'documentation' | 'academic';
  title: string;
  authorOrSource: string;
  description: string;
  link: string;
}

export const referencesData: ReferenceItem[] = [
  {
    category: 'books',
    title: "Introduction to Statistical Learning (ISLR)",
    authorOrSource: "Gareth James, Daniela Witten, Trevor Hastie, Robert Tibshirani",
    description: "One of the most accessible and highly recommended books on the statistical foundations of machine learning. Complete with practical labs in R and Python.",
    link: "https://www.statlearning.com/"
  },
  {
    category: 'books',
    title: "Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow",
    authorOrSource: "Aurélien Géron",
    description: "An outstanding, practical textbook covering everything from basic regression to deep neural networks, with fully functional Python code examples.",
    link: "https://www.oreilly.com/library/view/hands-on-machine-learning/9781492032631/"
  },
  {
    category: 'books',
    title: "Pattern Recognition and Machine Learning",
    authorOrSource: "Christopher M. Bishop",
    description: "A comprehensive, rigorous text for students looking to dive deep into Bayesian methods, probability distributions, and core mathematical proofs of ML.",
    link: "https://www.microsoft.com/en-us/research/uploads/prod/2006/01/Bishop-Pattern-Recognition-and-Machine-Learning-2006.pdf"
  },
  {
    category: 'courses',
    title: "Machine Learning Specialization",
    authorOrSource: "Andrew Ng (Coursera & DeepLearning.AI)",
    description: "The most famous introductory machine learning course in the world, teaching supervised learning, unsupervised learning, and practical tips for building ML systems.",
    link: "https://www.coursera.org/specializations/machine-learning-introduction"
  },
  {
    category: 'courses',
    title: "CS229: Machine Learning Course",
    authorOrSource: "Stanford University",
    description: "Stanford's premier, highly rigorous machine learning course, with complete lecture videos, syllabus, and study notes made publicly available.",
    link: "https://cs229.stanford.edu/"
  },
  {
    category: 'courses',
    title: "6.036: Introduction to Machine Learning",
    authorOrSource: "Massachusetts Institute of Technology (MIT)",
    description: "MIT OpenCourseWare introductory course providing a solid foundation in the mathematical models, structures, and capabilities of modern ML.",
    link: "https://ocw.mit.edu/courses/6-036-introduction-to-machine-learning-fall-2020/"
  },
  {
    category: 'documentation',
    title: "Scikit-learn Documentation",
    authorOrSource: "Scikit-learn Developers",
    description: "The official guide for Python's leading machine learning library. Incredibly well-written with practical examples, code tutorials, and API breakdowns.",
    link: "https://scikit-learn.org/stable/"
  },
  {
    category: 'documentation',
    title: "TensorFlow Documentation & Tutorials",
    authorOrSource: "Google Developers",
    description: "Comprehensive guides, developer roadmaps, and step-by-step notebooks for training high-performance neural networks from scratch.",
    link: "https://www.tensorflow.org/"
  },
  {
    category: 'documentation',
    title: "PyTorch Documentation",
    authorOrSource: "Meta AI & Linux Foundation",
    description: "The go-to resource for researchers and industry experts working on Deep Learning. Clear tutorials on tensor operations, autograd, and GPU deployment.",
    link: "https://pytorch.org/"
  },
  {
    category: 'academic',
    title: "Google Developers Machine Learning Crash Course",
    authorOrSource: "Google Developers",
    description: "A fast-paced, highly interactive self-study guide featuring videos, animations, and coding labs using TensorFlow APIs.",
    link: "https://developers.google.com/machine-learning/crash-course"
  },
  {
    category: 'academic',
    title: "Microsoft Learn: AI & ML Learning Paths",
    authorOrSource: "Microsoft",
    description: "Structured learning trajectories for building cloud-native AI solutions and deploying predictive models safely.",
    link: "https://learn.microsoft.com/en-us/training/paths/build-classical-machine-learning-models-with-supervised-learning/"
  }
];
