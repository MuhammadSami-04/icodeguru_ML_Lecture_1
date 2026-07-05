import { QuizQuestion } from '../types';

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "What is the primary goal of Machine Learning?",
    options: [
      "To write complex hardcoded rules for every computer operation",
      "To enable systems to learn from data and improve without explicit programming",
      "To replace human intelligence entirely with robotic physical devices",
      "To run basic databases at high speeds using parallel cloud architectures"
    ],
    correctAnswer: 1,
    explanation: "Machine Learning is focused on developing algorithms that can learn patterns from historical data to make decisions or predictions on new, unseen data, without being explicitly programmed for those specific scenarios."
  },
  {
    id: 2,
    question: "Which of the following scenarios is an example of Supervised Learning?",
    options: [
      "Grouping retail customers into five clusters based on purchasing behavior without any prior labels",
      "Training an agent to play chess by rewarding wins and penalizing losses",
      "Predicting house prices based on labeled historical housing data containing features and past sale prices",
      "Compressing a high-dimensional image dataset to reduce file size"
    ],
    correctAnswer: 2,
    explanation: "Predicting house prices is a Regression task (Supervised Learning) because the model learns from historical data that has both the inputs (house features) and the correct outputs or targets (the actual sales price)."
  },
  {
    id: 3,
    question: "What is the fundamental difference between Supervised and Unsupervised Learning?",
    options: [
      "Supervised learning requires labeled training data, while unsupervised learning works with unlabeled data",
      "Supervised learning is only used for text, whereas unsupervised is only used for numbers",
      "Unsupervised learning requires powerful supercomputers, while supervised learning can run on any phone",
      "Supervised learning has zero accuracy compared to unsupervised learning"
    ],
    correctAnswer: 0,
    explanation: "Supervised learning relies on training data that includes the correct ground-truth answers (labels) to guide the training process. Unsupervised learning analyzes raw, unlabeled data to find hidden patterns or groupings on its own."
  },
  {
    id: 4,
    question: "What is the task of predicting continuous, numerical values called?",
    options: [
      "Classification",
      "Clustering",
      "Regression",
      "Dimensionality Reduction"
    ],
    correctAnswer: 2,
    explanation: "Regression is the branch of supervised learning concerned with predicting continuous quantities, such as temperature, salaries, stock prices, or physical measurements."
  },
  {
    id: 5,
    question: "In Machine Learning, what do 'Labels' represent in a dataset?",
    options: [
      "The unique identification tags used to track database servers",
      "The input characteristics or independent variables (e.g., room count, zip code)",
      "The target outcomes or correct answers the model is trying to learn to predict (e.g., house price)",
      "The timestamps showing when the data was originally gathered"
    ],
    correctAnswer: 2,
    explanation: "Labels represent the 'ground truth' or target variable. For instance, in an email spam detection model, the inputs are the email text, and the label is 'Spam' or 'Not Spam'."
  },
  {
    id: 6,
    question: "Which type of Machine Learning trains an agent by providing feedback through rewards or penalties?",
    options: [
      "Supervised Learning",
      "Unsupervised Learning",
      "Reinforcement Learning",
      "Semi-Supervised Learning"
    ],
    correctAnswer: 2,
    explanation: "Reinforcement Learning is an agent-based approach. The agent interacts with an environment, takes actions, and receives feedback in the form of rewards (for correct actions) or penalties (for errors) to learn an optimal strategy."
  },
  {
    id: 7,
    question: "Which of the following is a classic example of a Classification problem?",
    options: [
      "Predicting the exact amount of rainfall in millimeters tomorrow",
      "Identifying whether an incoming email is 'Spam' or 'Inbox'",
      "Segmenting web visitors into three distinct buyer personas based on browsing behavior",
      "Recommending items on Amazon using collaborative filtering"
    ],
    correctAnswer: 1,
    explanation: "Identifying an email as 'Spam' or 'Inbox' is a binary classification task, because the goal is to predict a categorical class label (Spam vs. Not Spam) rather than a continuous number."
  },
  {
    id: 8,
    question: "Which algorithm is most commonly associated with Unsupervised Clustering?",
    options: [
      "Linear Regression",
      "K-Means Clustering",
      "Support Vector Machines (SVM)",
      "Logistic Regression"
    ],
    correctAnswer: 1,
    explanation: "K-Means is a popular unsupervised algorithm that partitions a dataset into 'K' distinct, non-overlapping clusters based on how close data points are to cluster centers (centroids)."
  },
  {
    id: 9,
    question: "What is 'Deep Learning' in relation to Artificial Intelligence and Machine Learning?",
    options: [
      "A completely separate branch of engineering that does not use data",
      "A specialized subset of Machine Learning based on multi-layered artificial neural networks",
      "An automated tool for writing standard SQL database schemas",
      "A legacy computer science theory that was replaced by simple linear regression"
    ],
    correctAnswer: 1,
    explanation: "Deep Learning is a specialized subfield of Machine Learning. It utilizes Artificial Neural Networks with multiple hidden layers ('deep' networks) to automatically discover features and patterns from highly complex data (like audio, images, or raw text)."
  },
  {
    id: 10,
    question: "What does PCA (Principal Component Analysis) do in Unsupervised Learning?",
    options: [
      "It generates brand new labels for categorical data",
      "It reduces the number of variables (dimensionality) in a dataset while preserving key variance",
      "It predicts high-precision stock values for financial portfolios",
      "It deletes all corrupt files in a cloud folder"
    ],
    correctAnswer: 1,
    explanation: "PCA is a classic Dimensionality Reduction technique. It simplifies high-dimensional datasets by projecting them onto a smaller set of orthogonal coordinates (principal components), reducing complexity while retaining most of the original variance."
  },
  {
    id: 11,
    question: "For what task would you use Logistic Regression?",
    options: [
      "Predicting a continuous house price from 0 to 10 million dollars",
      "Classifying data into discrete categories (e.g., True/False, Pass/Fail)",
      "Grouping unlabelled photos of animals into distinct categories",
      "Optimizing the navigation path of a robotic vacuum cleaner"
    ],
    correctAnswer: 1,
    explanation: "Despite its name containing 'Regression', Logistic Regression is primarily used for binary and multi-class Classification tasks. It models the probability that an input belongs to a particular category using a sigmoid function."
  },
  {
    id: 12,
    question: "What is an overfitted Machine Learning model?",
    options: [
      "A model that performs poorly on training data but works incredibly well on new data",
      "A model that has memorized the training data so closely that it fails to generalize to new, unseen data",
      "A model that is too simple to capture the underlying trend of the data",
      "A model that runs in under one millisecond on low-power devices"
    ],
    correctAnswer: 1,
    explanation: "Overfitting occurs when a model learns the noise and fine details of the training data too well. Consequently, it has extremely high training accuracy but performs poorly on test data because it failed to learn the actual underlying concept."
  },
  {
    id: 13,
    question: "In Supervised Learning, why is the dataset typically split into 'Training Data' and 'Testing Data'?",
    options: [
      "To ensure that there are twice as many files to upload to cloud servers",
      "To train the model on one portion, and evaluate its true general performance on a separate, unseen portion",
      "Because the algorithms cannot process datasets larger than 100 rows at once",
      "To make sure that half of the data is permanently erased to avoid duplicates"
    ],
    correctAnswer: 1,
    explanation: "Splitting data allows you to test the model on 'unseen' data (Testing Data). This provides an honest assessment of how the model will perform in the real world, helping detect problems like overfitting."
  },
  {
    id: 14,
    question: "Which of the following is an example of an Association Rule algorithm used to find market basket items commonly purchased together?",
    options: [
      "Linear Regression",
      "Apriori Algorithm",
      "K-Means Clustering",
      "Decision Trees"
    ],
    correctAnswer: 1,
    explanation: "The Apriori algorithm is a classic Unsupervised Learning method used for association rule mining. It finds relationships between items in transaction databases, famously showing combinations like 'People who buy diapers also buy beer'."
  },
  {
    id: 15,
    question: "Which field of AI is specifically concerned with training models to understand, interpret, and generate human written text?",
    options: [
      "Computer Vision (CV)",
      "Natural Language Processing (NLP)",
      "Robotic Motion Planning",
      "Dimensionality Reduction"
    ],
    correctAnswer: 1,
    explanation: "Natural Language Processing (NLP) is the intersection of AI and linguistics that focuses on how computers analyze and generate human languages, powering modern applications like Siri, Google Translate, and Large Language Models (LLMs)."
  }
];
