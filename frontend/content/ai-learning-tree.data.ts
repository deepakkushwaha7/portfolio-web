/**
 * The AI Learning Tree: every node on /ai-learning-tree.
 *
 * The page, the 3D tree, the outline, search, the guided route and the progress
 * counts are all generated from this file. To add a node, add an object to the
 * right `children` list; no code change is needed. The order within a level is
 * the recommended learning order, and the guided route follows it top to bottom.
 *
 *   id             unique, kebab-case; it is also the share link (/ai-learning-tree#id)
 *   kind           branch (holds other nodes) | concept | tool | course
 *   role           only on top-level nodes: roots | trunk | crown (others are branches)
 *   summary        two plain sentences a new developer understands
 *   icon           "si:<slug>" for a Simple Icons logo, "lucide:<name>" for a Lucide icon;
 *                  an unknown name falls back to a default icon for the kind
 *   prerequisites  ids of nodes to learn first
 *   links          learn (best free course or tutorial), docs (official documentation),
 *                  deeper (a paper or a long read); each optional
 *
 * A duplicate id or an unknown prerequisite fails the build (lib/ai-tree.ts).
 */

export type TreeKind = 'branch' | 'concept' | 'tool' | 'course'

export type TreeLinks = { learn?: string; docs?: string; deeper?: string }

export type TreeNode = {
  id: string
  name: string
  kind: TreeKind
  role?: 'roots' | 'trunk' | 'crown'
  summary: string
  icon: string
  prerequisites?: string[]
  links?: TreeLinks
  children?: TreeNode[]
}

/** Shown on the page as "Last updated". Change it when nodes or links change. */
export const TREE_UPDATED = '2026-11-27'

export const AI_LEARNING_TREE: TreeNode[] = [
  // ─── Roots ────────────────────────────────────────────────────────────────
  {
    id: 'foundations',
    name: 'Foundations',
    kind: 'branch',
    role: 'roots',
    icon: 'lucide:sprout',
    summary:
      'The mathematics and programming that everything else in AI is built on. You do not need all of it on day one, but every branch above draws on these roots.',
    children: [
      {
        id: 'mathematics',
        name: 'Mathematics',
        kind: 'branch',
        icon: 'lucide:sigma',
        summary:
          'Three areas of maths explain most of machine learning: linear algebra, probability and calculus. Aim for intuition first; the formulas make sense once you see what they do.',
        children: [
          {
            id: 'linear-algebra',
            name: 'Linear algebra',
            kind: 'concept',
            icon: 'lucide:grid-3x3',
            summary:
              'The maths of vectors and matrices, which is how models store data and weights. Almost every operation inside a neural network is a matrix multiplication.',
            links: {
              learn: 'https://www.3blue1brown.com/?topic=linear-algebra',
              deeper: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/',
            },
          },
          {
            id: 'probability-statistics',
            name: 'Probability and statistics',
            kind: 'concept',
            icon: 'lucide:dices',
            summary:
              'The maths of uncertainty: how likely something is, and what a sample tells you about the whole. Models output probabilities, and you need statistics to judge whether a result is real or luck.',
            links: {
              learn: 'https://www.khanacademy.org/math/statistics-probability',
              deeper: 'https://www.statlearning.com',
            },
          },
          {
            id: 'calculus',
            name: 'Calculus',
            kind: 'concept',
            icon: 'lucide:chart-spline',
            summary:
              'The maths of change: how much an output moves when an input moves a little. Training a model is calculus in action, because gradients tell each weight which way to adjust.',
            links: { learn: 'https://www.3blue1brown.com/?topic=calculus' },
          },
        ],
      },
      {
        id: 'programming',
        name: 'Programming',
        kind: 'branch',
        icon: 'lucide:code',
        summary:
          'The working tools of AI: Python, its two core data libraries, and SQL. Most courses and most production AI code assume you can read and write these.',
        children: [
          {
            id: 'python',
            name: 'Python',
            kind: 'tool',
            icon: 'si:python',
            summary:
              'The main programming language of AI and data work. Nearly every library, course and example on this tree is written in it.',
            links: { learn: 'https://www.kaggle.com/learn/python', docs: 'https://docs.python.org/3/tutorial/' },
          },
          {
            id: 'numpy',
            name: 'NumPy',
            kind: 'tool',
            icon: 'si:numpy',
            summary:
              'A Python library for fast maths on arrays of numbers. It is linear algebra in code, and deep learning frameworks copy its style.',
            prerequisites: ['python', 'linear-algebra'],
            links: { learn: 'https://numpy.org/learn/', docs: 'https://numpy.org/doc/stable/' },
          },
          {
            id: 'pandas',
            name: 'pandas',
            kind: 'tool',
            icon: 'si:pandas',
            summary:
              'A Python library for loading, cleaning and reshaping tables of data. Most machine learning projects start with a pandas table.',
            prerequisites: ['python'],
            links: {
              learn: 'https://www.kaggle.com/learn/pandas',
              docs: 'https://pandas.pydata.org/docs/getting_started/',
            },
          },
          {
            id: 'sql',
            name: 'SQL',
            kind: 'concept',
            icon: 'lucide:database',
            summary:
              'The language for asking questions of a database. Most company data lives in SQL databases, so most AI projects begin with a query.',
            links: { learn: 'https://sqlbolt.com' },
          },
        ],
      },
    ],
  },

  // ─── Trunk ────────────────────────────────────────────────────────────────
  {
    id: 'machine-learning',
    name: 'Machine learning',
    kind: 'branch',
    role: 'trunk',
    icon: 'lucide:tree-pine',
    summary:
      'Programs that learn patterns from data instead of following hand-written rules. It is the trunk of the tree: deep learning, language models and agents all grew out of it.',
    prerequisites: ['mathematics', 'programming'],
    children: [
      {
        id: 'ml-crash-course',
        name: 'Start here: Machine Learning Crash Course',
        kind: 'course',
        icon: 'si:google',
        summary:
          "Google's free, short introduction to machine learning with videos and exercises. It is the fastest way to see the whole trunk before going deeper.",
        prerequisites: ['python'],
        links: { learn: 'https://developers.google.com/machine-learning/crash-course' },
      },
      {
        id: 'ml-specialization',
        name: 'Machine Learning Specialization, Andrew Ng',
        kind: 'course',
        icon: 'si:coursera',
        summary:
          'The best-known beginner course in machine learning, taught by Andrew Ng. It builds the core ideas step by step and can be audited for free.',
        prerequisites: ['python'],
        links: { learn: 'https://www.coursera.org/specializations/machine-learning-introduction' },
      },
      {
        id: 'supervised-learning',
        name: 'Supervised learning',
        kind: 'branch',
        icon: 'lucide:tags',
        summary:
          'Learning from examples that come with the right answer, such as emails already marked spam or not spam. It is the most widely used kind of machine learning.',
        children: [
          {
            id: 'regression',
            name: 'Regression',
            kind: 'concept',
            icon: 'lucide:trending-up',
            summary:
              'Predicting a number, such as a price or a temperature, from input data. Linear regression is the simplest model and the usual first step.',
            prerequisites: ['linear-algebra'],
            links: {
              learn: 'https://developers.google.com/machine-learning/crash-course/linear-regression',
              docs: 'https://scikit-learn.org/stable/modules/linear_model.html',
            },
          },
          {
            id: 'classification',
            name: 'Classification',
            kind: 'concept',
            icon: 'lucide:tags',
            summary:
              'Predicting a category, such as spam or not spam, from input data. Many real products are classifiers underneath.',
            prerequisites: ['regression'],
            links: {
              learn: 'https://developers.google.com/machine-learning/crash-course/classification',
              docs: 'https://scikit-learn.org/stable/supervised_learning.html',
            },
          },
          {
            id: 'decision-trees-random-forests',
            name: 'Decision trees and random forests',
            kind: 'concept',
            icon: 'lucide:trees',
            summary:
              'A decision tree predicts by asking a series of yes or no questions about the data. A random forest combines many trees, which makes the result more reliable.',
            prerequisites: ['classification'],
            links: {
              learn: 'https://developers.google.com/machine-learning/decision-forests',
              docs: 'https://scikit-learn.org/stable/modules/tree.html',
            },
          },
          {
            id: 'gradient-boosting',
            name: 'Gradient boosting',
            kind: 'concept',
            icon: 'lucide:chart-no-axes-combined',
            summary:
              'Builds trees one after another, each one correcting the mistakes of the ones before. It is often the strongest method for data in tables.',
            prerequisites: ['decision-trees-random-forests'],
            links: {
              learn: 'https://developers.google.com/machine-learning/decision-forests/intro-to-gbdt',
              docs: 'https://scikit-learn.org/stable/modules/ensemble.html',
            },
          },
          {
            id: 'xgboost',
            name: 'XGBoost',
            kind: 'tool',
            icon: 'si:xgboost',
            summary:
              'A fast, popular library for gradient boosting. It is a common first choice for predictions on spreadsheet-like data.',
            prerequisites: ['gradient-boosting'],
            links: { docs: 'https://xgboost.readthedocs.io', deeper: 'https://arxiv.org/abs/1603.02754' },
          },
        ],
      },
      {
        id: 'unsupervised-learning',
        name: 'Unsupervised learning',
        kind: 'branch',
        icon: 'lucide:shapes',
        summary:
          'Finding structure in data that has no labels. It is used to group similar things and to simplify large datasets.',
        children: [
          {
            id: 'clustering',
            name: 'Clustering',
            kind: 'concept',
            icon: 'lucide:group',
            summary:
              'Grouping similar items together without being told the groups in advance. It is used for customer segments, topic discovery and spotting unusual data.',
            links: {
              learn: 'https://developers.google.com/machine-learning/clustering',
              docs: 'https://scikit-learn.org/stable/modules/clustering.html',
            },
          },
          {
            id: 'dimensionality-reduction',
            name: 'Dimensionality reduction',
            kind: 'concept',
            icon: 'lucide:minimize-2',
            summary:
              'Squeezing data with many columns into a few while keeping most of the information. It makes data easier to plot, store and learn from.',
            prerequisites: ['linear-algebra'],
            links: {
              docs: 'https://scikit-learn.org/stable/modules/decomposition.html',
              deeper: 'https://distill.pub/2016/misread-tsne/',
            },
          },
        ],
      },
      {
        id: 'model-evaluation',
        name: 'Model evaluation',
        kind: 'branch',
        icon: 'lucide:ruler',
        summary:
          'How you find out whether a model is actually good. The habits learned here carry all the way up to evaluating language models.',
        children: [
          {
            id: 'train-validation-test-splits',
            name: 'Train, validation and test splits',
            kind: 'concept',
            icon: 'lucide:split',
            summary:
              'Dividing your data so the model is tested on examples it has never seen. Without this, a model can look perfect and still fail on real data.',
            links: {
              learn: 'https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets',
              docs: 'https://scikit-learn.org/stable/modules/cross_validation.html',
            },
          },
          {
            id: 'classification-metrics',
            name: 'Metrics: accuracy, precision, recall, F1',
            kind: 'concept',
            icon: 'lucide:target',
            summary:
              'Different ways to score a model, each answering a different question about its mistakes. Accuracy alone misleads when one outcome is rare, which is why the others exist.',
            prerequisites: ['classification'],
            links: {
              learn: 'https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall',
              docs: 'https://scikit-learn.org/stable/modules/model_evaluation.html',
            },
          },
          {
            id: 'overfitting-regularisation',
            name: 'Overfitting and regularisation',
            kind: 'concept',
            icon: 'lucide:scale',
            summary:
              'Overfitting is when a model memorises its training data and fails on new data. Regularisation is the set of techniques that keeps a model simple enough to generalise.',
            prerequisites: ['train-validation-test-splits'],
            links: { learn: 'https://developers.google.com/machine-learning/crash-course/overfitting' },
          },
        ],
      },
      {
        id: 'feature-engineering',
        name: 'Feature engineering',
        kind: 'concept',
        icon: 'lucide:wrench',
        summary:
          'Turning raw data into inputs a model can learn from, such as turning a date into a day of the week. Good features often matter more than the choice of model.',
        prerequisites: ['pandas'],
        links: { learn: 'https://www.kaggle.com/learn/feature-engineering' },
      },
      {
        id: 'scikit-learn',
        name: 'scikit-learn',
        kind: 'tool',
        icon: 'si:scikitlearn',
        summary:
          'The standard Python library for classic machine learning. It gives every model the same simple interface: fit on data, then predict.',
        prerequisites: ['numpy', 'pandas'],
        links: {
          learn: 'https://scikit-learn.org/stable/getting_started.html',
          docs: 'https://scikit-learn.org/stable/user_guide.html',
        },
      },
      {
        id: 'kaggle-learn',
        name: 'Kaggle Learn',
        kind: 'course',
        icon: 'si:kaggle',
        summary:
          'Free, short, hands-on courses that run in the browser. They are a good way to practise each idea on real data straight after reading about it.',
        links: { learn: 'https://www.kaggle.com/learn' },
      },
      {
        id: 'reinforcement-learning',
        name: 'Reinforcement learning',
        kind: 'branch',
        icon: 'lucide:gamepad-2',
        summary:
          'Learning by trial and error, guided by rewards instead of labelled examples. It is how programs learned to play games, and its ideas return later in the training of language models.',
        children: [
          {
            id: 'agents-rewards-policies',
            name: 'Agents, rewards and policies',
            kind: 'concept',
            icon: 'lucide:trophy',
            summary:
              'An agent takes actions, receives rewards and learns a policy, which is its rule for what to do next. These three ideas are the whole vocabulary of reinforcement learning.',
            links: {
              learn: 'https://spinningup.openai.com/en/latest/spinningup/rl_intro.html',
              deeper: 'http://incompleteideas.net/book/the-book-2nd.html',
            },
          },
          {
            id: 'deep-rl-course',
            name: 'Deep RL Course',
            kind: 'course',
            icon: 'si:huggingface',
            summary:
              "Hugging Face's free course on reinforcement learning with neural networks. You train agents to play games and share them as you go.",
            prerequisites: ['agents-rewards-policies', 'pytorch'],
            links: { learn: 'https://huggingface.co/learn/deep-rl-course' },
          },
        ],
      },
    ],
  },

  // ─── Branch: Deep learning ────────────────────────────────────────────────
  {
    id: 'deep-learning',
    name: 'Deep learning',
    kind: 'branch',
    icon: 'lucide:brain',
    summary:
      'Machine learning with neural networks that have many layers. It is what made images, speech and language workable, and every branch above it depends on it.',
    prerequisites: ['machine-learning'],
    children: [
      {
        id: 'neural-networks-visually',
        name: 'Neural networks, visually',
        kind: 'course',
        icon: 'si:youtube',
        summary:
          "3Blue1Brown's animated series on how neural networks work. It gives the clearest picture of what a network is before you write any code.",
        links: { learn: 'https://www.3blue1brown.com/?topic=neural-networks' },
      },
      {
        id: 'fastai-practical-deep-learning',
        name: 'Practical Deep Learning, fast.ai',
        kind: 'course',
        icon: 'si:fastai',
        summary:
          'A free course that has you training real models from the first lesson and explains the theory afterwards. It suits people who learn by building.',
        prerequisites: ['python'],
        links: { learn: 'https://course.fast.ai' },
      },
      {
        id: 'deep-learning-specialization',
        name: 'Deep Learning Specialization',
        kind: 'course',
        icon: 'si:coursera',
        summary:
          "Andrew Ng's five-course series on neural networks, from the basics to sequence models. It is more theoretical than fast.ai and can be audited for free.",
        prerequisites: ['ml-specialization'],
        links: { learn: 'https://www.coursera.org/specializations/deep-learning' },
      },
      {
        id: 'neural-network-basics',
        name: 'Neural network basics',
        kind: 'branch',
        icon: 'lucide:network',
        summary:
          'The three ideas every neural network shares: layers of simple units, a way to measure error, and a way to reduce it. Once these are clear, every architecture is a variation.',
        children: [
          {
            id: 'neurons-layers-activations',
            name: 'Neurons, layers and activations',
            kind: 'concept',
            icon: 'lucide:layers',
            summary:
              'A neuron multiplies its inputs by weights, adds them up and passes the result through a simple function called an activation. Stacking layers of neurons lets a network learn complicated patterns.',
            prerequisites: ['linear-algebra'],
            links: {
              learn: 'https://developers.google.com/machine-learning/crash-course/neural-networks',
              deeper: 'https://www.deeplearningbook.org',
            },
          },
          {
            id: 'backpropagation',
            name: 'Backpropagation',
            kind: 'concept',
            icon: 'lucide:undo-2',
            summary:
              'The method that works out how much each weight contributed to the error, by passing the error backwards through the network. It is how every neural network learns.',
            prerequisites: ['calculus', 'neurons-layers-activations'],
            links: {
              learn: 'https://www.3blue1brown.com/lessons/backpropagation',
              deeper: 'https://cs231n.github.io/optimization-2/',
            },
          },
          {
            id: 'optimisers-learning-rate',
            name: 'Optimisers and learning rate',
            kind: 'concept',
            icon: 'lucide:gauge',
            summary:
              'An optimiser decides how to change the weights after each batch of data, and the learning rate sets the size of each step. Too large and training falls apart; too small and it never finishes.',
            prerequisites: ['backpropagation'],
            links: {
              learn: 'https://cs231n.github.io/neural-networks-3/',
              deeper: 'https://www.ruder.io/optimizing-gradient-descent/',
            },
          },
        ],
      },
      {
        id: 'convolutional-networks',
        name: 'Convolutional networks, for images',
        kind: 'concept',
        icon: 'lucide:image',
        summary:
          'Networks that slide small filters across an image to find edges, shapes and then whole objects. They made computer vision practical.',
        prerequisites: ['neural-network-basics'],
        links: { learn: 'https://cs231n.stanford.edu', deeper: 'https://cs231n.github.io/convolutional-networks/' },
      },
      {
        id: 'recurrent-networks-lstm',
        name: 'Recurrent networks and LSTM, for sequences',
        kind: 'concept',
        icon: 'lucide:repeat',
        summary:
          'Networks that read a sequence one step at a time and keep a memory of what came before. They were the standard for text and speech until transformers replaced them.',
        prerequisites: ['neural-network-basics'],
        links: {
          learn: 'https://colah.github.io/posts/2015-08-Understanding-LSTMs/',
          deeper: 'https://karpathy.github.io/2015/05/21/rnn-effectiveness/',
        },
      },
      {
        id: 'embeddings',
        name: 'Embeddings',
        kind: 'concept',
        icon: 'lucide:map-pin',
        summary:
          'A way to turn words, images or products into lists of numbers, so that similar things end up close together. They are the bridge from deep learning to search, recommendations and language models.',
        prerequisites: ['neural-network-basics'],
        links: {
          learn: 'https://developers.google.com/machine-learning/crash-course/embeddings',
          deeper: 'https://jalammar.github.io/illustrated-word2vec/',
        },
      },
      {
        id: 'frameworks',
        name: 'Frameworks',
        kind: 'branch',
        icon: 'lucide:boxes',
        summary:
          'The libraries used to build and train neural networks. Learn one well; the ideas transfer to the others.',
        children: [
          {
            id: 'pytorch',
            name: 'PyTorch',
            kind: 'tool',
            icon: 'si:pytorch',
            summary:
              'The most widely used deep learning framework in research and increasingly in production. It feels like NumPy with automatic gradients and GPU support.',
            prerequisites: ['numpy', 'neural-network-basics'],
            links: { learn: 'https://docs.pytorch.org/tutorials/', docs: 'https://docs.pytorch.org/docs/stable/index.html' },
          },
          {
            id: 'tensorflow',
            name: 'TensorFlow',
            kind: 'tool',
            icon: 'si:tensorflow',
            summary:
              "Google's deep learning framework, with strong tools for putting models on servers, phones and browsers. Many existing production systems run on it.",
            prerequisites: ['numpy', 'neural-network-basics'],
            links: { learn: 'https://www.tensorflow.org/learn', docs: 'https://www.tensorflow.org/api_docs' },
          },
          {
            id: 'keras',
            name: 'Keras',
            kind: 'tool',
            icon: 'si:keras',
            summary:
              'A simple, high-level way to define and train neural networks in a few lines. It runs on top of TensorFlow, PyTorch or JAX.',
            prerequisites: ['neural-network-basics'],
            links: { learn: 'https://keras.io/getting_started/', docs: 'https://keras.io' },
          },
          {
            id: 'jax',
            name: 'JAX',
            kind: 'tool',
            icon: 'si:jax',
            summary:
              'A Google library that adds automatic gradients and very fast compilation to NumPy-style code. It is popular in research where speed and custom maths matter.',
            prerequisites: ['numpy'],
            links: { learn: 'https://github.com/jax-ml/jax', docs: 'https://docs.jax.dev' },
          },
        ],
      },
    ],
  },

  // ─── Branch: Transformers and NLP ─────────────────────────────────────────
  {
    id: 'transformers-nlp',
    name: 'Transformers and NLP',
    kind: 'branch',
    icon: 'lucide:languages',
    summary:
      'Natural language processing is getting computers to work with human language. The transformer, introduced in 2017, is the design behind every modern language model.',
    prerequisites: ['deep-learning', 'embeddings'],
    children: [
      {
        id: 'attention',
        name: 'Attention',
        kind: 'concept',
        icon: 'lucide:eye',
        summary:
          'A mechanism that lets a model decide which other words matter when it reads each word. It is the central idea of the transformer.',
        prerequisites: ['embeddings'],
        links: {
          learn: 'https://jalammar.github.io/illustrated-transformer/',
          deeper: 'https://lilianweng.github.io/posts/2018-06-24-attention/',
        },
      },
      {
        id: 'attention-is-all-you-need',
        name: '"Attention Is All You Need"',
        kind: 'concept',
        icon: 'lucide:file-text',
        summary:
          'The 2017 paper that introduced the transformer and dropped recurrent networks altogether. Almost every model higher on this tree descends from it.',
        prerequisites: ['attention'],
        links: {
          learn: 'https://nlp.seas.harvard.edu/annotated-transformer/',
          deeper: 'https://arxiv.org/abs/1706.03762',
        },
      },
      {
        id: 'tokenisation',
        name: 'Tokenisation',
        kind: 'concept',
        icon: 'lucide:scissors',
        summary:
          'Splitting text into small pieces called tokens, which are the units a model actually reads and writes. Token counts decide both the cost of a request and how much text fits in it.',
        links: {
          learn: 'https://huggingface.co/learn/llm-course/chapter6/1',
          docs: 'https://huggingface.co/docs/tokenizers',
        },
      },
      {
        id: 'encoder-models-bert',
        name: 'Encoder models, BERT family',
        kind: 'concept',
        icon: 'lucide:scan-text',
        summary:
          'Transformers that read a whole text at once to understand it. They are used for classification, search and embeddings, not for writing text.',
        prerequisites: ['attention'],
        links: {
          learn: 'https://jalammar.github.io/illustrated-bert/',
          deeper: 'https://arxiv.org/abs/1810.04805',
        },
      },
      {
        id: 'decoder-models-gpt',
        name: 'Decoder models, GPT family',
        kind: 'concept',
        icon: 'lucide:pen-line',
        summary:
          'Transformers that write text one token at a time, each time predicting what comes next. Today’s chat models are very large versions of this design.',
        prerequisites: ['attention'],
        links: {
          learn: 'https://jalammar.github.io/illustrated-gpt2/',
          deeper: 'https://arxiv.org/abs/2005.14165',
        },
      },
      {
        id: 'stanford-cs224n',
        name: 'Stanford CS224N',
        kind: 'course',
        icon: 'lucide:graduation-cap',
        summary:
          "Stanford's university course on natural language processing with deep learning, with lectures and notes free online. It is the thorough, mathematical route through this branch.",
        prerequisites: ['neural-network-basics', 'pytorch'],
        links: { learn: 'https://web.stanford.edu/class/cs224n/' },
      },
      {
        id: 'hugging-face-llm-course',
        name: 'Hugging Face LLM Course',
        kind: 'course',
        icon: 'si:huggingface',
        summary:
          'A free, practical course on using transformer models with the Hugging Face libraries. It takes you from loading a model to fine-tuning and sharing one.',
        prerequisites: ['python'],
        links: { learn: 'https://huggingface.co/learn/llm-course' },
      },
      {
        id: 'hugging-face-transformers',
        name: 'Hugging Face Transformers',
        kind: 'tool',
        icon: 'si:huggingface',
        summary:
          'The standard library for downloading and running pretrained transformer models. A few lines of code give you a working model for text, images or audio.',
        prerequisites: ['pytorch'],
        links: {
          learn: 'https://huggingface.co/docs/transformers/quicktour',
          docs: 'https://huggingface.co/docs/transformers',
        },
      },
    ],
  },

  // ─── Branch: Large language models ────────────────────────────────────────
  {
    id: 'large-language-models',
    name: 'Large language models',
    kind: 'branch',
    icon: 'lucide:message-square-text',
    summary:
      'Very large transformer models trained on huge amounts of text, such as Claude, GPT and Gemini. This branch covers how they are made, which ones exist and how to run them.',
    prerequisites: ['transformers-nlp'],
    children: [
      {
        id: 'how-an-llm-is-made',
        name: 'How an LLM is made',
        kind: 'branch',
        icon: 'lucide:factory',
        summary:
          'The steps that turn raw text into a useful assistant: pretraining, fine-tuning, compression and alignment. Building a tiny one yourself is the best way to understand the large ones.',
        children: [
          {
            id: 'pretraining',
            name: 'Pretraining',
            kind: 'concept',
            icon: 'lucide:library',
            summary:
              'Training a model on a huge amount of text to predict the next token. This one simple task is where a language model picks up grammar, facts and reasoning patterns.',
            prerequisites: ['decoder-models-gpt', 'tokenisation'],
            links: { learn: 'https://www.youtube.com/watch?v=zjkBMFhNj_g' },
          },
          {
            id: 'zero-to-hero',
            name: 'Build an LLM from scratch: Zero to Hero',
            kind: 'course',
            icon: 'si:youtube',
            summary:
              "Andrej Karpathy's free video series that builds a GPT from an empty file, one idea at a time. Nothing explains how these models work more clearly.",
            prerequisites: ['python', 'backpropagation'],
            links: { learn: 'https://karpathy.ai/zero-to-hero.html' },
          },
          {
            id: 'nanogpt',
            name: 'nanoGPT',
            kind: 'tool',
            icon: 'si:github',
            summary:
              'A small, readable codebase for training a GPT model. It is short enough to read from start to finish and real enough to train on your own data.',
            prerequisites: ['pytorch', 'decoder-models-gpt'],
            links: { docs: 'https://github.com/karpathy/nanoGPT' },
          },
          {
            id: 'llms-from-scratch',
            name: "LLMs from scratch, the book's code",
            kind: 'course',
            icon: 'si:github',
            summary:
              "The free code and notebooks from Sebastian Raschka's book Build a Large Language Model (From Scratch). They walk through every part of a GPT-style model in order.",
            prerequisites: ['pytorch'],
            links: { learn: 'https://github.com/rasbt/LLMs-from-scratch' },
          },
          {
            id: 'fine-tuning',
            name: 'Fine-tuning',
            kind: 'concept',
            icon: 'lucide:sliders-horizontal',
            summary:
              'Continuing to train a pretrained model on your own, smaller dataset so it becomes better at one job. It changes the model itself, unlike prompting, which only changes the input.',
            prerequisites: ['pretraining'],
            links: {
              learn: 'https://huggingface.co/learn/llm-course/chapter3/1',
              docs: 'https://huggingface.co/docs/transformers/training',
            },
          },
          {
            id: 'lora-peft',
            name: 'LoRA and PEFT',
            kind: 'tool',
            icon: 'si:huggingface',
            summary:
              'LoRA fine-tunes a model by training a small set of extra weights instead of all of them. PEFT is the Hugging Face library that makes this, and similar low-cost methods, easy to use.',
            prerequisites: ['fine-tuning'],
            links: { docs: 'https://huggingface.co/docs/peft', deeper: 'https://arxiv.org/abs/2106.09685' },
          },
          {
            id: 'quantisation',
            name: 'Quantisation',
            kind: 'concept',
            icon: 'lucide:shrink',
            summary:
              "Storing a model's numbers with less precision so it needs less memory and runs faster. It is what lets a large model run on a laptop, at a small cost in quality.",
            prerequisites: ['pretraining'],
            links: {
              learn: 'https://huggingface.co/docs/optimum/concept_guides/quantization',
              deeper: 'https://huggingface.co/blog/hf-bitsandbytes-integration',
            },
          },
          {
            id: 'alignment-rlhf',
            name: 'Alignment and RLHF',
            kind: 'concept',
            icon: 'lucide:shield-check',
            summary:
              'Alignment is the work of making a model helpful, honest and safe instead of only fluent. RLHF, reinforcement learning from human feedback, is one method: people rate answers and the model learns from the ratings.',
            prerequisites: ['fine-tuning', 'agents-rewards-policies'],
            links: { learn: 'https://huggingface.co/blog/rlhf', deeper: 'https://arxiv.org/abs/2203.02155' },
          },
        ],
      },
      {
        id: 'model-families',
        name: 'Model families',
        kind: 'branch',
        icon: 'lucide:blocks',
        summary:
          'The models you can use today fall into two groups: hosted models you call over the internet, and open-weight models you can download. Most products start with a hosted one.',
        children: [
          {
            id: 'hosted-models-api',
            name: 'Hosted models through an API',
            kind: 'concept',
            icon: 'lucide:cloud',
            summary:
              'Using a model that a company runs for you: you send text over the internet and pay for each token. It is the quickest way to build with the most capable models.',
            prerequisites: ['python', 'tokenisation'],
            links: { learn: 'https://github.com/anthropics/courses' },
          },
          {
            id: 'claude-api',
            name: 'Claude API',
            kind: 'tool',
            icon: 'si:claude',
            summary:
              "Anthropic's API for the Claude models. It covers text, images, tool use and long documents.",
            prerequisites: ['hosted-models-api'],
            links: { docs: 'https://platform.claude.com/docs/en/home' },
          },
          {
            id: 'openai-api',
            name: 'OpenAI API',
            kind: 'tool',
            icon: 'si:openai',
            summary:
              "OpenAI's API for the GPT models. Many other tools copy its request format, so it is worth knowing even if you use another provider.",
            prerequisites: ['hosted-models-api'],
            links: { docs: 'https://developers.openai.com/api/docs' },
          },
          {
            id: 'gemini-api',
            name: 'Gemini API',
            kind: 'tool',
            icon: 'si:googlegemini',
            summary:
              "Google's API for the Gemini models. It handles text, images, audio and video in one request.",
            prerequisites: ['hosted-models-api'],
            links: { docs: 'https://ai.google.dev/gemini-api/docs' },
          },
          {
            id: 'open-weight-models',
            name: 'Open-weight models',
            kind: 'concept',
            icon: 'lucide:lock-open',
            summary:
              'Models whose trained weights are published, so anyone can download, run and fine-tune them. They give you control over cost and privacy in exchange for running them yourself.',
            links: {
              learn: 'https://huggingface.co/docs/hub/models-the-hub',
              docs: 'https://huggingface.co/models',
            },
          },
        ],
      },
      {
        id: 'running-models-yourself',
        name: 'Running models yourself',
        kind: 'branch',
        icon: 'lucide:hard-drive',
        summary:
          'The tools that run open-weight models on your own laptop or servers. They range from one-command desktop apps to engines built for heavy production traffic.',
        prerequisites: ['open-weight-models'],
        children: [
          {
            id: 'ollama',
            name: 'Ollama',
            kind: 'tool',
            icon: 'si:ollama',
            summary:
              'The easiest way to run open-weight models on your own computer. One command downloads a model and starts a local API.',
            links: { learn: 'https://ollama.com', docs: 'https://docs.ollama.com' },
          },
          {
            id: 'llama-cpp',
            name: 'llama.cpp',
            kind: 'tool',
            icon: 'si:llamacpp',
            summary:
              'A lightweight engine that runs quantised models on ordinary processors and laptops. Ollama and many other local tools are built on it.',
            prerequisites: ['quantisation'],
            links: { docs: 'https://github.com/ggml-org/llama.cpp' },
          },
          {
            id: 'vllm',
            name: 'vLLM',
            kind: 'tool',
            icon: 'si:vllm',
            summary:
              'A high-throughput server for running open-weight models on GPUs. It is built for production traffic, where many requests arrive at once.',
            links: { docs: 'https://docs.vllm.ai' },
          },
        ],
      },
      {
        id: 'beyond-text',
        name: 'Beyond text',
        kind: 'branch',
        icon: 'lucide:images',
        summary:
          'Models that work with images, audio and video as well as text. The ideas are the same as for language models, applied to other kinds of data.',
        children: [
          {
            id: 'multimodal-models',
            name: 'Multimodal models: vision and audio',
            kind: 'concept',
            icon: 'lucide:scan-eye',
            summary:
              'Models that take more than one kind of input, such as a photo with a question about it. They work by turning images and sound into the same kind of tokens the model uses for text.',
            prerequisites: ['embeddings', 'attention'],
            links: {
              learn: 'https://huggingface.co/learn/computer-vision-course/unit4/multimodal-models/a_multimodal_world',
              deeper: 'https://arxiv.org/abs/2103.00020',
            },
          },
          {
            id: 'diffusion-models',
            name: 'Diffusion models, image generation',
            kind: 'course',
            icon: 'si:huggingface',
            summary:
              "Hugging Face's free course on diffusion models, the method behind most image generators. They learn to turn random noise into a picture, one small step at a time.",
            prerequisites: ['pytorch'],
            links: { learn: 'https://huggingface.co/learn/diffusion-course' },
          },
        ],
      },
    ],
  },

  // ─── Branch: Building with LLMs ───────────────────────────────────────────
  {
    id: 'building-with-llms',
    name: 'Building with LLMs',
    kind: 'branch',
    icon: 'lucide:hammer',
    summary:
      'Turning a language model into a working application. This branch covers what you give the model, how you get structured answers back, and how you connect it to your own data.',
    prerequisites: ['hosted-models-api'],
    children: [
      {
        id: 'prompt-engineering',
        name: 'Prompt engineering',
        kind: 'concept',
        icon: 'lucide:message-square-quote',
        summary:
          'Writing instructions that get a model to do what you actually want. Clear context, examples and a stated output format make a large difference to quality.',
        links: {
          learn: 'https://www.promptingguide.ai',
          docs: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview',
        },
      },
      {
        id: 'context-engineering',
        name: 'Context engineering',
        kind: 'concept',
        icon: 'lucide:layout-list',
        summary:
          'Deciding everything the model sees on each request: instructions, documents, tool results and history. A model can only be as good as the context it is given.',
        prerequisites: ['prompt-engineering', 'tokenisation'],
        links: { deeper: 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents' },
      },
      {
        id: 'structured-output-tool-calling',
        name: 'Structured output and tool calling',
        kind: 'concept',
        icon: 'lucide:braces',
        summary:
          'Getting a model to answer in a fixed format such as JSON, and to ask your code to run a function for it. This is what lets a model work with other software instead of only producing text.',
        prerequisites: ['prompt-engineering'],
        links: { docs: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview' },
      },
      {
        id: 'embeddings-vector-search',
        name: 'Embeddings and vector search',
        kind: 'branch',
        icon: 'lucide:search',
        summary:
          'Finding text by meaning instead of exact words. You turn text into embeddings, store them, and search for the nearest ones to a question.',
        prerequisites: ['embeddings'],
        children: [
          {
            id: 'vector-databases',
            name: 'Vector databases',
            kind: 'concept',
            icon: 'lucide:database',
            summary:
              'Databases built to store embeddings and quickly find the ones closest to a query. They are the storage layer behind semantic search and most RAG systems.',
            links: { learn: 'https://www.pinecone.io/learn/vector-database/' },
          },
          {
            id: 'faiss',
            name: 'FAISS',
            kind: 'tool',
            icon: 'si:meta',
            summary:
              "Meta's library for fast similarity search over very large sets of vectors. It is a library you call from code, not a database server.",
            links: { learn: 'https://github.com/facebookresearch/faiss', docs: 'https://faiss.ai' },
          },
          {
            id: 'pgvector',
            name: 'pgvector',
            kind: 'tool',
            icon: 'si:postgresql',
            summary:
              'An extension that adds vector search to the PostgreSQL database. If your data is already in Postgres, it avoids running a second database.',
            prerequisites: ['sql'],
            links: { docs: 'https://github.com/pgvector/pgvector' },
          },
          {
            id: 'qdrant',
            name: 'Qdrant',
            kind: 'tool',
            icon: 'si:qdrant',
            summary:
              'An open-source vector database with strong filtering, so you can combine similarity search with ordinary conditions. It can be self-hosted or used as a cloud service.',
            links: { docs: 'https://qdrant.tech/documentation/' },
          },
          {
            id: 'weaviate',
            name: 'Weaviate',
            kind: 'tool',
            icon: 'si:weaviate',
            summary:
              'An open-source vector database with hybrid keyword and vector search built in. It can also create the embeddings for you.',
            links: { learn: 'https://weaviate.io', docs: 'https://docs.weaviate.io' },
          },
          {
            id: 'chroma',
            name: 'Chroma',
            kind: 'tool',
            icon: 'si:chroma',
            summary:
              'A simple open-source vector database that runs inside your Python program. It is a common choice for prototypes and small projects.',
            links: { docs: 'https://docs.trychroma.com' },
          },
        ],
      },
      {
        id: 'rag',
        name: 'Retrieval-augmented generation, RAG',
        kind: 'branch',
        icon: 'lucide:book-open-check',
        summary:
          'Looking up relevant documents first and giving them to the model along with the question. It lets a model answer from your data, with sources, without retraining it.',
        prerequisites: ['embeddings-vector-search', 'prompt-engineering'],
        links: {
          learn: 'https://huggingface.co/learn/cookbook/advanced_rag',
          deeper: 'https://arxiv.org/abs/2005.11401',
        },
        children: [
          {
            id: 'chunking',
            name: 'Chunking',
            kind: 'concept',
            icon: 'lucide:scissors',
            summary:
              'Splitting documents into pieces small enough to search and to fit in a prompt. Where you cut decides whether the right passage can be found at all.',
            links: { learn: 'https://www.pinecone.io/learn/chunking-strategies/' },
          },
          {
            id: 'hybrid-search-reranking',
            name: 'Hybrid search and reranking',
            kind: 'concept',
            icon: 'lucide:list-filter',
            summary:
              'Hybrid search combines keyword search with vector search, so exact terms and meaning both count. Reranking then uses a second, more careful model to put the best results first.',
            prerequisites: ['vector-databases'],
            links: {
              learn: 'https://docs.pinecone.io/guides/search/hybrid-search',
              deeper: 'https://www.pinecone.io/learn/series/rag/rerankers/',
            },
          },
          {
            id: 'grounding-citations',
            name: 'Grounding and citations',
            kind: 'concept',
            icon: 'lucide:quote',
            summary:
              'Making the model answer only from the documents it was given, and point to the passage behind each claim. It is the main defence against made-up answers.',
            links: { docs: 'https://platform.claude.com/docs/en/build-with-claude/citations' },
          },
          {
            id: 'graphrag',
            name: 'GraphRAG',
            kind: 'tool',
            icon: 'si:graphrag',
            summary:
              "Microsoft's open-source approach that builds a knowledge graph from your documents and retrieves through it. It helps with questions that need facts connected across many documents.",
            prerequisites: ['knowledge-graphs'],
            links: { docs: 'https://microsoft.github.io/graphrag/', deeper: 'https://arxiv.org/abs/2404.16130' },
          },
        ],
      },
      {
        id: 'application-frameworks',
        name: 'Application frameworks',
        kind: 'branch',
        icon: 'lucide:package',
        summary:
          'Libraries that provide ready-made parts for LLM applications, such as document loaders, retrievers and chains of steps. They save time, but learn the plain API first so you know what they are doing.',
        prerequisites: ['hosted-models-api'],
        children: [
          {
            id: 'langchain',
            name: 'LangChain',
            kind: 'tool',
            icon: 'si:langchain',
            summary:
              'The most widely used framework for LLM applications, with connectors to most models, databases and tools. It is useful for wiring many parts together quickly.',
            links: { docs: 'https://docs.langchain.com' },
          },
          {
            id: 'llamaindex',
            name: 'LlamaIndex',
            kind: 'tool',
            icon: 'si:llamaindex',
            summary:
              'A framework focused on connecting LLMs to your own data. It is strongest at loading, indexing and retrieving documents for RAG.',
            links: { docs: 'https://developers.llamaindex.ai/python/framework/' },
          },
          {
            id: 'dspy',
            name: 'DSPy',
            kind: 'tool',
            icon: 'si:dspy',
            summary:
              'A framework from Stanford where you describe what each step should do and let the library write and tune the prompts. It treats prompts as something to optimise against examples, not to write by hand.',
            links: { docs: 'https://dspy.ai' },
          },
          {
            id: 'haystack',
            name: 'Haystack',
            kind: 'tool',
            icon: 'si:haystack',
            summary:
              'An open-source framework from deepset for building search and RAG pipelines. It is designed around clear, testable pipeline steps for production use.',
            links: { docs: 'https://haystack.deepset.ai' },
          },
        ],
      },
    ],
  },

  // ─── Branch: Knowledge and structure ──────────────────────────────────────
  {
    id: 'knowledge-structure',
    name: 'Knowledge and structure',
    kind: 'branch',
    icon: 'lucide:share-2',
    summary:
      'Ways to write down what exists in a business and how it relates, so software and models can use it. This structure is what lets an AI system answer from facts instead of from similar-sounding text.',
    prerequisites: ['sql'],
    children: [
      {
        id: 'taxonomy',
        name: 'Taxonomy',
        kind: 'concept',
        icon: 'lucide:list-tree',
        summary:
          'A tree of categories with agreed names, such as Product, then Hardware, then Laptop. It gives a company one shared vocabulary.',
        links: {
          learn: 'https://deepakkushwaha.com/writing/ontology-vs-taxonomy-vs-knowledge-graph',
          deeper: 'https://www.w3.org/TR/skos-primer/',
        },
      },
      {
        id: 'ontology',
        name: 'Ontology',
        kind: 'branch',
        icon: 'lucide:workflow',
        summary:
          'A model of the types of things in a domain and the relationships allowed between them, such as a Customer places an Order. It is a schema for meaning, independent of any one database.',
        prerequisites: ['taxonomy'],
        children: [
          {
            id: 'ontology-development-101',
            name: 'Ontology Development 101',
            kind: 'course',
            icon: 'lucide:graduation-cap',
            summary:
              "Stanford's short, classic guide to building your first ontology. It walks through the decisions step by step using a wine example.",
            links: { learn: 'https://protege.stanford.edu/publications/ontology_development/ontology101.pdf' },
          },
          {
            id: 'rdf',
            name: 'RDF',
            kind: 'concept',
            icon: 'lucide:waypoints',
            summary:
              'A web standard that stores every fact as three parts: subject, relationship, object. It is the data format underneath most formal ontologies.',
            links: { learn: 'https://www.w3.org/TR/rdf11-primer/' },
          },
          {
            id: 'owl',
            name: 'OWL',
            kind: 'concept',
            icon: 'lucide:book-type',
            summary:
              'The web standard language for writing ontologies on top of RDF. It lets you define classes, relationships and rules that software can reason over.',
            prerequisites: ['rdf'],
            links: { learn: 'https://www.w3.org/TR/owl2-primer/', docs: 'https://www.w3.org/OWL/' },
          },
          {
            id: 'shacl',
            name: 'SHACL',
            kind: 'concept',
            icon: 'lucide:clipboard-check',
            summary:
              'A web standard for checking that graph data follows the rules you set, such as every order must have a customer. It plays the role that validation plays for ordinary data.',
            prerequisites: ['rdf'],
            links: { docs: 'https://www.w3.org/TR/shacl/' },
          },
          {
            id: 'protege',
            name: 'Protégé',
            kind: 'tool',
            icon: 'si:protege',
            summary:
              "Stanford's free editor for building and viewing ontologies. It is the standard tool for learning OWL by doing.",
            prerequisites: ['owl'],
            links: { docs: 'https://protege.stanford.edu' },
          },
        ],
      },
      {
        id: 'knowledge-graphs',
        name: 'Knowledge graphs',
        kind: 'branch',
        icon: 'lucide:network',
        summary:
          'Real records stored as nodes and the relationships between them, in the shape the ontology defines. They answer questions that need several facts connected together.',
        prerequisites: ['ontology'],
        children: [
          {
            id: 'neo4j-graphacademy',
            name: 'Neo4j GraphAcademy',
            kind: 'course',
            icon: 'si:neo4j',
            summary:
              'Free, hands-on courses from Neo4j on graph databases, with a practice database in the browser. It is the easiest way to start working with a real graph.',
            links: { learn: 'https://graphacademy.neo4j.com' },
          },
          {
            id: 'cypher',
            name: 'Cypher',
            kind: 'tool',
            icon: 'si:neo4j',
            summary:
              'The query language for Neo4j and other property graph databases. You draw the pattern of nodes and relationships you are looking for, almost like a sketch in text.',
            prerequisites: ['sql'],
            links: {
              learn: 'https://graphacademy.neo4j.com/courses/cypher-fundamentals/',
              docs: 'https://neo4j.com/docs/cypher-manual/current/',
            },
          },
          {
            id: 'sparql',
            name: 'SPARQL',
            kind: 'tool',
            icon: 'si:semanticweb',
            summary:
              'The standard query language for RDF data. It is what you use to ask questions of ontologies and public datasets such as Wikidata.',
            prerequisites: ['rdf'],
            links: {
              learn: 'https://www.wikidata.org/wiki/Wikidata:SPARQL_tutorial',
              docs: 'https://www.w3.org/TR/sparql11-query/',
            },
          },
          {
            id: 'knowledge-graph-vs-vector-database',
            name: 'Knowledge graph vs vector database',
            kind: 'concept',
            icon: 'lucide:git-compare-arrows',
            summary:
              'A vector database finds text by meaning, and a knowledge graph finds facts by relationship. Knowing where each one fails tells you which your system needs, and it is often both.',
            prerequisites: ['vector-databases'],
            links: { learn: 'https://deepakkushwaha.com/writing/knowledge-graph-vs-vector-database' },
          },
        ],
      },
    ],
  },

  // ─── Branch: AI agents ────────────────────────────────────────────────────
  {
    id: 'ai-agents',
    name: 'AI agents',
    kind: 'branch',
    icon: 'lucide:bot',
    summary:
      'Systems where a language model decides which steps to take and which tools to use to reach a goal. They can do real work, which is why their limits and controls matter as much as their abilities.',
    prerequisites: ['structured-output-tool-calling'],
    children: [
      {
        id: 'building-effective-agents',
        name: 'What an agent is: Building Effective Agents',
        kind: 'course',
        icon: 'si:anthropic',
        summary:
          "Anthropic's guide to what agents are and the simple patterns that work in practice. Read it first: it shows when you need an agent and when a fixed workflow is enough.",
        links: { learn: 'https://www.anthropic.com/engineering/building-effective-agents' },
      },
      {
        id: 'hugging-face-agents-course',
        name: 'Hugging Face Agents Course',
        kind: 'course',
        icon: 'si:huggingface',
        summary:
          'A free course that takes you from the idea of an agent to building one with several frameworks. It ends with a graded project.',
        prerequisites: ['python'],
        links: { learn: 'https://huggingface.co/learn/agents-course' },
      },
      {
        id: 'agent-loop-react',
        name: 'The agent loop: plan, act, check (ReAct)',
        kind: 'concept',
        icon: 'lucide:refresh-cw',
        summary:
          'An agent works in a loop: think about what to do, take one action, look at the result, and repeat. The ReAct paper showed that mixing reasoning and actions this way works better than either alone.',
        links: {
          learn: 'https://huggingface.co/learn/agents-course/unit1/agent-steps-and-structure',
          deeper: 'https://arxiv.org/abs/2210.03629',
        },
      },
      {
        id: 'agent-tools',
        name: 'Tools',
        kind: 'concept',
        icon: 'lucide:wrench',
        summary:
          'Functions an agent is allowed to call, such as searching a database or sending an email. An agent can only do what its tools let it do, so tool design is most of agent design.',
        prerequisites: ['structured-output-tool-calling'],
        links: {
          learn: 'https://huggingface.co/learn/agents-course/unit1/tools',
          docs: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview',
        },
      },
      {
        id: 'agent-memory',
        name: 'Memory',
        kind: 'concept',
        icon: 'lucide:brain-circuit',
        summary:
          'How an agent keeps track of what it has done and learned, within one task and across tasks. A model forgets everything between requests, so memory has to be built around it.',
        prerequisites: ['context-engineering'],
        links: { deeper: 'https://lilianweng.github.io/posts/2023-06-23-agent/' },
      },
      {
        id: 'agent-harness',
        name: 'Agent harness: the runtime around a model (tools, context, permissions)',
        kind: 'concept',
        icon: 'lucide:cog',
        summary:
          'The program that runs the loop around the model: it supplies tools, manages the context and enforces what the agent may do. Two agents on the same model can behave very differently because their harnesses differ.',
        prerequisites: ['agent-loop-react', 'agent-tools'],
        links: { deeper: 'https://www.anthropic.com/engineering/building-agents-with-the-claude-agent-sdk' },
      },
      {
        id: 'coding-agents',
        name: 'Coding agents',
        kind: 'concept',
        icon: 'lucide:square-terminal',
        summary:
          'Agents that read a codebase, edit files and run commands to complete programming tasks. They are the most mature kind of agent in daily use today.',
        prerequisites: ['agent-harness'],
        links: {
          docs: 'https://code.claude.com/docs/en/overview',
          deeper: 'https://code.claude.com/docs/en/best-practices',
        },
      },
      {
        id: 'protocols',
        name: 'Protocols',
        kind: 'branch',
        icon: 'lucide:plug',
        summary:
          'Shared standards for how agents connect to tools and to each other. They mean a tool built once can be used by many different agents.',
        children: [
          {
            id: 'mcp',
            name: 'Model Context Protocol, MCP',
            kind: 'tool',
            icon: 'si:modelcontextprotocol',
            summary:
              'An open standard for connecting AI applications to tools and data sources. You build a connector once and any MCP-compatible agent can use it.',
            prerequisites: ['agent-tools'],
            links: { docs: 'https://modelcontextprotocol.io' },
          },
          {
            id: 'a2a',
            name: 'Agent2Agent, A2A',
            kind: 'tool',
            icon: 'si:a2a',
            summary:
              'An open standard for agents built by different teams or vendors to talk to each other. MCP connects an agent to tools; A2A connects agents to agents.',
            links: { learn: 'https://a2a-protocol.org', docs: 'https://github.com/a2aproject/A2A' },
          },
        ],
      },
      {
        id: 'multi-agent-systems',
        name: 'Multi-agent systems',
        kind: 'branch',
        icon: 'lucide:users',
        summary:
          'Several agents with different roles working on one task, such as a planner, a builder and a reviewer. They help with large jobs, but they add cost and new ways to fail, so start with one agent.',
        prerequisites: ['agent-loop-react'],
        children: [
          {
            id: 'langgraph',
            name: 'LangGraph',
            kind: 'tool',
            icon: 'si:langgraph',
            summary:
              'A library for building agents as a graph of steps with saved state. It gives precise control over the flow, including pauses for human approval.',
            links: { docs: 'https://docs.langchain.com/oss/python/langgraph/overview' },
          },
          {
            id: 'crewai',
            name: 'CrewAI',
            kind: 'tool',
            icon: 'si:crewai',
            summary:
              'A framework for teams of agents, each with a role, a goal and tools. It is quick to start with when a task splits naturally into roles.',
            links: { docs: 'https://docs.crewai.com' },
          },
          {
            id: 'autogen',
            name: 'AutoGen',
            kind: 'tool',
            icon: 'si:autogen',
            summary:
              "Microsoft's open-source framework for agents that solve tasks by talking to each other. It is widely used in research on multi-agent systems.",
            links: { docs: 'https://microsoft.github.io/autogen/stable/' },
          },
          {
            id: 'openai-agents-sdk',
            name: 'OpenAI Agents SDK',
            kind: 'tool',
            icon: 'si:openai',
            summary:
              "OpenAI's small library for building agents that use tools and hand tasks to each other. It includes tracing and guardrails.",
            links: { docs: 'https://openai.github.io/openai-agents-python/' },
          },
        ],
      },
      {
        id: 'human-approval-guardrails',
        name: 'Human approval and guardrails for actions',
        kind: 'concept',
        icon: 'lucide:hand',
        summary:
          'Rules that make an agent stop and ask a person before doing anything that cannot be undone, such as sending money or deleting data. They are what makes it safe to give an agent real tools.',
        prerequisites: ['agent-tools'],
        links: {
          learn: 'https://deepakkushwaha.com/writing/ai-system-design-for-developers',
          docs: 'https://docs.langchain.com/oss/python/langgraph/interrupts',
        },
      },
    ],
  },

  // ─── Branch: Running AI in production ─────────────────────────────────────
  {
    id: 'llmops',
    name: 'Running AI in production, LLMOps',
    kind: 'branch',
    icon: 'lucide:server-cog',
    summary:
      'Everything needed to keep an AI system working once real users depend on it: testing, monitoring, safety and cost control. This is where most of the work is after the demo.',
    prerequisites: ['building-with-llms'],
    children: [
      {
        id: 'mlops-foundations',
        name: 'Foundations of MLOps',
        kind: 'branch',
        icon: 'lucide:container',
        summary:
          'The engineering habits that make machine learning repeatable: packaged environments, automated tests and automated releases. LLMOps builds on all of them.',
        children: [
          {
            id: 'made-with-ml',
            name: 'Made With ML',
            kind: 'course',
            icon: 'lucide:graduation-cap',
            summary:
              'A free course on taking a machine learning model from a notebook to a tested, deployed service. It teaches the engineering side that most courses skip.',
            prerequisites: ['python', 'machine-learning'],
            links: { learn: 'https://madewithml.com' },
          },
          {
            id: 'docker',
            name: 'Docker',
            kind: 'tool',
            icon: 'si:docker',
            summary:
              'A tool that packages an application with everything it needs into a container that runs the same everywhere. It is how most AI services are shipped.',
            links: { learn: 'https://docs.docker.com/learn/', docs: 'https://docs.docker.com' },
          },
          {
            id: 'ci-cd-models-prompts',
            name: 'CI/CD for models and prompts',
            kind: 'concept',
            icon: 'lucide:git-pull-request-arrow',
            summary:
              'Automatically testing and releasing every change, including changes to prompts and models and not only to code. It stops a small prompt edit from quietly breaking production.',
            prerequisites: ['docker', 'golden-test-sets'],
            links: {
              learn: 'https://www.promptfoo.dev/docs/integrations/ci-cd/',
              deeper: 'https://ml-ops.org',
            },
          },
        ],
      },
      {
        id: 'llm-evaluation',
        name: 'Evaluation',
        kind: 'branch',
        icon: 'lucide:clipboard-check',
        summary:
          'Measuring whether an AI system gives good answers, before and after every change. Without it, you cannot tell an improvement from a regression.',
        prerequisites: ['model-evaluation'],
        children: [
          {
            id: 'golden-test-sets',
            name: 'Golden test sets',
            kind: 'concept',
            icon: 'lucide:list-checks',
            summary:
              'A fixed set of real questions with known good answers that you run on every change. It is the simplest and most valuable evaluation you can build.',
            links: { learn: 'https://hamel.dev/blog/posts/evals/' },
          },
          {
            id: 'llm-as-judge',
            name: 'LLM-as-judge',
            kind: 'concept',
            icon: 'lucide:gavel',
            summary:
              "Using a language model to grade another model's answers against written criteria. It scales far beyond human review, but the judge itself must be checked against human labels.",
            prerequisites: ['golden-test-sets'],
            links: {
              learn: 'https://hamel.dev/blog/posts/llm-judge/',
              deeper: 'https://eugeneyan.com/writing/llm-evaluators/',
            },
          },
          {
            id: 'ragas',
            name: 'Ragas',
            kind: 'tool',
            icon: 'si:ragas',
            summary:
              'An open-source library for scoring RAG systems. It measures things such as whether the answer is supported by the retrieved documents.',
            prerequisites: ['rag'],
            links: { docs: 'https://docs.ragas.io' },
          },
          {
            id: 'deepeval',
            name: 'DeepEval',
            kind: 'tool',
            icon: 'si:deepeval',
            summary:
              'An open-source testing framework for LLM applications that works like ordinary unit tests. You write test cases and it scores the answers with built-in metrics.',
            links: { learn: 'https://deepeval.com/docs/getting-started', docs: 'https://github.com/confident-ai/deepeval' },
          },
          {
            id: 'promptfoo',
            name: 'promptfoo',
            kind: 'tool',
            icon: 'si:promptfoo',
            summary:
              'An open-source tool for comparing prompts and models side by side on the same test cases. It runs from the command line and fits into automated release checks.',
            links: { docs: 'https://www.promptfoo.dev' },
          },
        ],
      },
      {
        id: 'experimentation',
        name: 'Experimentation',
        kind: 'branch',
        icon: 'lucide:flask-conical',
        summary:
          'Keeping a record of what you tried, with which settings, and what happened. It turns improving a model or prompt from guesswork into a repeatable process.',
        children: [
          {
            id: 'prompt-model-versioning',
            name: 'Prompt and model versioning',
            kind: 'concept',
            icon: 'lucide:git-commit-horizontal',
            summary:
              'Giving every version of a prompt and model a name and a history, like code. It lets you see what changed when quality moves, and roll back when it drops.',
            links: { learn: 'https://langfuse.com/docs/prompt-management/overview' },
          },
          {
            id: 'mlflow',
            name: 'MLflow',
            kind: 'tool',
            icon: 'si:mlflow',
            summary:
              'An open-source platform for tracking experiments, storing models and comparing runs. It now also covers prompts and LLM traces.',
            links: { learn: 'https://mlflow.org', docs: 'https://mlflow.org/docs/latest/' },
          },
          {
            id: 'weights-and-biases',
            name: 'Weights & Biases',
            kind: 'tool',
            icon: 'si:weightsandbiases',
            summary:
              'A hosted tool for logging training runs and comparing them with charts. It is widely used by teams that train or fine-tune their own models.',
            links: { docs: 'https://docs.coreweave.com/products/wandb' },
          },
        ],
      },
      {
        id: 'observability',
        name: 'Observability',
        kind: 'branch',
        icon: 'lucide:activity',
        summary:
          'Seeing what your AI system actually did for each request in production: every step, its inputs, outputs, time and cost. It is how you find out why an answer went wrong.',
        children: [
          {
            id: 'tracing-llm-application',
            name: 'Tracing an LLM application',
            kind: 'concept',
            icon: 'lucide:route',
            summary:
              'Recording each step of a request, such as retrieval, model calls and tool calls, as one connected timeline. A trace shows where time and money went and where an answer went wrong.',
            links: {
              learn: 'https://langfuse.com/docs/observability/overview',
              docs: 'https://opentelemetry.io/docs/specs/semconv/gen-ai/',
            },
          },
          {
            id: 'langfuse',
            name: 'Langfuse',
            kind: 'tool',
            icon: 'si:langfuse',
            summary:
              'An open-source platform for tracing, evaluating and managing prompts for LLM applications. It can be self-hosted, which matters when data must stay in-house.',
            links: { docs: 'https://langfuse.com/docs' },
          },
          {
            id: 'langsmith',
            name: 'LangSmith',
            kind: 'tool',
            icon: 'si:langchain',
            summary:
              'A hosted platform from the LangChain team for tracing and evaluating LLM applications. It works with or without LangChain.',
            links: { learn: 'https://www.langchain.com/langsmith', docs: 'https://docs.langchain.com/langsmith/observability' },
          },
          {
            id: 'arize-phoenix',
            name: 'Arize Phoenix',
            kind: 'tool',
            icon: 'si:arize',
            summary:
              'An open-source tool for tracing and evaluating LLM applications that you can run on your own machine. It is built on the OpenTelemetry standard.',
            links: { learn: 'https://arize.com/phoenix/', docs: 'https://arize.com/docs/phoenix' },
          },
          {
            id: 'opentelemetry',
            name: 'OpenTelemetry',
            kind: 'tool',
            icon: 'si:opentelemetry',
            summary:
              'The open standard for collecting traces, metrics and logs from software. Using it means your AI traces can go to any monitoring tool instead of being locked to one.',
            links: { docs: 'https://opentelemetry.io' },
          },
        ],
      },
      {
        id: 'safety-guardrails',
        name: 'Safety and guardrails',
        kind: 'branch',
        icon: 'lucide:shield',
        summary:
          'Protecting an AI system from misuse and from its own mistakes. It covers attacks through the input, harmful or wrong output, and leaks of private data.',
        children: [
          {
            id: 'prompt-injection',
            name: 'Prompt injection',
            kind: 'concept',
            icon: 'lucide:syringe',
            summary:
              'An attack where text inside a document, web page or message tricks the model into following new instructions. It is the main security risk for any model that reads untrusted content or uses tools.',
            links: {
              learn: 'https://simonwillison.net/series/prompt-injection/',
              deeper: 'https://genai.owasp.org/llmrisk/llm01-prompt-injection/',
            },
          },
          {
            id: 'owasp-llm-top-10',
            name: 'OWASP Top 10 for LLM applications',
            kind: 'course',
            icon: 'si:owasp',
            summary:
              'A free, widely used list of the ten most important security risks in LLM applications, with examples and fixes. Use it as a checklist before launching.',
            links: { learn: 'https://genai.owasp.org' },
          },
          {
            id: 'guardrails-ai',
            name: 'Guardrails AI',
            kind: 'tool',
            icon: 'si:guardrailsai',
            summary:
              "An open-source library for checking a model's inputs and outputs against rules you choose. It can block or fix responses that contain private data, wrong formats or unwanted content.",
            links: { docs: 'https://www.guardrailsai.com' },
          },
          {
            id: 'nemo-guardrails',
            name: 'NeMo Guardrails',
            kind: 'tool',
            icon: 'si:nvidia',
            summary:
              "NVIDIA's open-source toolkit for adding programmable rules to conversational AI. You define which topics and actions are allowed and it enforces them around the model.",
            links: { docs: 'https://github.com/NVIDIA-NeMo/Guardrails' },
          },
        ],
      },
      {
        id: 'cost-routing',
        name: 'Cost and routing',
        kind: 'branch',
        icon: 'lucide:coins',
        summary:
          'Keeping the bill under control as usage grows. The main levers are sending each request to the cheapest model that can handle it and not paying twice for the same work.',
        children: [
          {
            id: 'intent-routing',
            name: 'Intent routing before the LLM',
            kind: 'concept',
            icon: 'lucide:split',
            summary:
              'Classifying each request with a small, cheap model before deciding which model, if any, should answer it. Many requests do not need a large model at all.',
            prerequisites: ['classification'],
            links: { learn: 'https://deepakkushwaha.com/writing/intent-routing-before-llm' },
          },
          {
            id: 'caching',
            name: 'Caching',
            kind: 'concept',
            icon: 'lucide:database-zap',
            summary:
              'Reusing earlier work instead of paying for it again, either a whole answer or the repeated part of a prompt. It cuts both cost and waiting time.',
            links: { docs: 'https://platform.claude.com/docs/en/build-with-claude/prompt-caching' },
          },
          {
            id: 'litellm',
            name: 'LiteLLM gateway',
            kind: 'tool',
            icon: 'si:litellm',
            summary:
              'An open-source gateway that puts many model providers behind one API. It adds budgets, logging, rate limits and automatic fallback when a provider is down.',
            links: { docs: 'https://docs.litellm.ai' },
          },
        ],
      },
      {
        id: 'serving',
        name: 'Serving',
        kind: 'concept',
        icon: 'lucide:server',
        summary:
          'Running a model so that many users can call it at once with acceptable speed. It covers batching requests, streaming answers and scaling the hardware up and down.',
        prerequisites: ['vllm', 'docker'],
        links: { learn: 'https://huggingface.co/docs/text-generation-inference', docs: 'https://docs.vllm.ai' },
      },
    ],
  },

  // ─── Crown ────────────────────────────────────────────────────────────────
  {
    id: 'ai-system-design',
    name: 'AI system design',
    kind: 'branch',
    role: 'crown',
    icon: 'lucide:crown',
    summary:
      'Putting every branch below together into one system that a business can rely on. It is the work of an AI architect: deciding which parts are needed, how they connect and what can go wrong.',
    prerequisites: ['rag', 'knowledge-graphs', 'ai-agents', 'llmops'],
    children: [
      {
        id: 'five-layers',
        name: 'The five layers between a demo and a product',
        kind: 'concept',
        icon: 'lucide:layers',
        summary:
          'A reference design with five layers: structure, retrieval, routing, agents and evaluation. Each layer fixes one failure that appears when a demo meets real company data.',
        links: { learn: 'https://deepakkushwaha.com/writing/ai-system-design-for-developers' },
      },
      {
        id: 'ontology-grounded-rag',
        name: 'Ontology-grounded RAG',
        kind: 'concept',
        icon: 'lucide:book-open-check',
        summary:
          'RAG that retrieves through an ontology and a knowledge graph as well as through vector search. It answers questions that span several records and can show how it reached the answer.',
        prerequisites: ['rag', 'ontology', 'knowledge-graphs'],
        links: { learn: 'https://deepakkushwaha.com/writing/ontology-grounded-rag' },
      },
      {
        id: 'agentic-sdlc-pipeline',
        name: 'The agentic SDLC pipeline',
        kind: 'concept',
        icon: 'lucide:git-merge',
        summary:
          'A software delivery process where agents handle the stages between a ticket and a validated feature. People stay in control at the specification and at the final review.',
        prerequisites: ['coding-agents', 'llm-evaluation'],
        links: { learn: 'https://deepakkushwaha.com/writing/agentic-sdlc-pipeline' },
      },
      {
        id: 'what-an-ai-architect-does',
        name: 'What an AI architect does',
        kind: 'concept',
        icon: 'lucide:compass',
        summary:
          'The role that designs the whole AI system, not one model or one feature. It means choosing where AI belongs, what it must be grounded in, and how it will be measured and paid for.',
        links: { learn: 'https://deepakkushwaha.com/writing/what-does-an-ai-architect-do' },
      },
    ],
  },
]
