import type { ResearchItem, ResearchSection } from '@/types';

export const RESEARCH_SECTIONS: ResearchSection[] = [
  'AI Research',
  'Machine Learning Experiments',
  'Quantitative Finance',
  'Mathematical Explorations',
  'Technical Investigations',
  'Research Papers and Notes',
];

export const RESEARCH_ITEMS: ResearchItem[] = [
  {
    slug: 'gradient-dynamics-and-curvature',
    title: 'First-Order Optimization Dynamics on Non-Convex Surfaces',
    section: 'Machine Learning Experiments',
    classification: 'Personal Experiment',
    summary:
      'Interactive numerical investigation comparing SGD, Momentum, and Adam step trajectories across ill-conditioned valleys.',
    date: '2026-11',
    tags: ['Optimization', 'Gradient Descent', 'Linear Algebra', 'NumPy'],
    researchQuestion:
      'How do momentum decay and adaptive per-parameter scaling alter convergence stability along narrow ravines versus saddle points?',
    background:
      'Understanding loss geometry is central to training neural networks reliably. In anisotropic quadratics where Hessian eigenvalues span orders of magnitude, vanilla gradient descent oscillates along high-curvature axes while making slow progress along flat directions.',
    methodology: [
      'Construct synthetic 2D test functions (anisotropic quadratic & Rosenbrock-inspired curvature) with exact analytical gradients.',
      'Implement vanilla SGD, classical Momentum (beta = 0.9), and Adam-style adaptive step scaling from scratch.',
      'Measure step count, trajectory oscillation amplitude, and distance to stationary points across learning rates.',
    ],
    experiments: [
      'Sweep learning rate alpha across [0.01, 0.25] under fixed condition number kappa = 25.',
      'Compare damping behavior in the high-curvature y-axis relative to steady progress along x.',
    ],
    findings: [
      'Momentum reduces orthogonal oscillation when beta is tuned to the curvature ratio, accelerating progress along shallow valleys.',
      'Excessive learning rates without damping cause immediate divergence even when gradient magnitudes look small near initialization.',
    ],
    references: [
      { label: 'Goh, G. — Why Momentum Really Works (Distill, 2017)', url: 'https://distill.pub/2017/momentum/' },
      { label: 'Kingma & Ba — Adam: A Method for Stochastic Optimization' },
    ],
    interactiveModel: 'gradient-descent',
  },
  {
    slug: 'stochastic-drift-and-alpha-decay',
    title: 'Stochastic Processes, Mean Reversion & Signal-to-Noise in Alpha Models',
    section: 'Quantitative Finance',
    classification: 'Personal Experiment',
    summary:
      'Mathematical exploration of Ornstein-Uhlenbeck mean reversion, synthetic return paths, and why noisy signals degrade Sharpe ratios out-of-sample.',
    date: '2026-12',
    tags: ['Quantitative Finance', 'Stochastic Calculus', 'Sharpe Ratio', 'Python'],
    researchQuestion:
      'How sensitive is an idealized mean-reverting signal to estimation error in drift and volatility under finite sample windows?',
    background:
      'Quantitative research sits at the intersection of probability theory, statistical inference, and execution constraints. Studying synthetic stochastic processes isolates signal behavior from market microstructure noise.',
    methodology: [
      'Simulate synthetic price/spread paths using discrete Ornstein-Uhlenbeck and Geometric Brownian Motion equations.',
      'Compute rolling z-scores and evaluate theoretical risk-adjusted return metrics on purely synthetic trajectories.',
      'Vary noise-to-signal ratio sigma and mean-reversion speed theta to observe drawdown sensitivity.',
    ],
    experiments: [
      'Run controlled Monte Carlo paths comparing pure random walk (theta = 0) against mean-reverting spreads (theta > 0).',
      'Observe how transaction-cost assumptions erode high-turnover signals.',
    ],
    findings: [
      'Even strong in-sample t-statistics vanish rapidly when true mean-reversion speed theta is small relative to diffusion sigma.',
      'Strict separation between mathematical hypothesis formulation and out-of-sample validation prevents overfitting to noise.',
    ],
    references: [
      { label: 'Chan, E. — Algorithmic Trading: Winning Strategies and Their Rationale' },
      { label: 'Cont, R. — Empirical Properties of Asset Returns' },
    ],
    interactiveModel: 'brownian-alpha',
  },
  {
    slug: 'bias-variance-and-double-descent',
    title: 'Model Complexity, Regularization & the Bias-Variance Tradeoff',
    section: 'AI Research',
    classification: 'Study Note',
    summary:
      'Visual study note examining polynomial capacity, L2 ridge shrinkage, and generalization error curves on noisy targets.',
    date: '2026-10',
    tags: ['Statistical Learning', 'Generalization', 'Regularization'],
    researchQuestion:
      'At what capacity threshold does unregularized interpolation begin amplifying observation noise, and how does L2 penalty reshape the effective degrees of freedom?',
    background:
      'Classical statistical learning theory balances approximation error (bias) against estimation variance. Studying low-dimensional regression makes the mechanics of overfitting directly observable.',
    methodology: [
      'Generate noisy sinusoidal samples with controlled Gaussian noise.',
      'Fit polynomial basis models of varying degree and L2 regularization lambda.',
      'Track training MSE vs validation MSE across model capacity.',
    ],
    experiments: [
      'Compare unregularized degree-1 through degree-14 fits on 24 training points.',
      'Apply ridge penalty lambda to observe smooth conditioning of Vandermonde matrices.',
    ],
    findings: [
      'Training error decreases monotonically with degree while validation error spikes sharply once basis count approaches sample size.',
      'Small L2 penalties suppress high-frequency coefficient explosion without sacrificing macro trend fit.',
    ],
    references: [
      { label: 'Hastie, Tibshirani & Friedman — The Elements of Statistical Learning' },
    ],
    interactiveModel: 'bias-variance',
  },
  {
    slug: 'linear-algebra-for-attention',
    title: 'Matrix Perspectives on Scaled Dot-Product Attention',
    section: 'Mathematical Explorations',
    classification: 'Study Note',
    summary:
      'Decomposing Query-Key similarity geometry, variance scaling by 1/sqrt(d_k), and low-rank projection intuition.',
    date: '2026-09',
    tags: ['Transformers', 'Linear Algebra', 'Probability'],
    researchQuestion:
      'Why does scaling dot products by the inverse square root of head dimension preserve softmax gradient flow?',
    background:
      'If query and key components are independent random variables with zero mean and unit variance, their dot product has variance equal to d_k. Unscaled logits push softmax into saturated regions with vanishing gradients.',
    methodology: [
      'Derive the variance of inner products under i.i.d. standard normal assumptions.',
      'Analyze softmax Jacobian sensitivity as logit temperature grows.',
    ],
    experiments: [
      'Compute empirical entropy of softmax weights across dimensions d_k = 8, 64, 512 with and without scaling.',
    ],
    findings: [
      'Dividing by sqrt(d_k) keeps logit variance invariant to embedding width, stabilizing early training dynamics.',
    ],
    references: [
      { label: 'Vaswani et al. — Attention Is All You Need (2017)', url: 'https://arxiv.org/abs/1706.03762' },
    ],
  },
  {
    slug: 'git-sync-architecture-note',
    title: 'Zero-Backend Portfolio Synchronization via GitHub REST API',
    section: 'Technical Investigations',
    classification: 'Technical Investigation',
    summary:
      'Designing resilient client-side repository discovery with TTL caching, rate-limit awareness, and stale-while-error fallback.',
    date: '2026-12',
    tags: ['REST API', 'TypeScript', 'Caching', 'Frontend Architecture'],
    researchQuestion:
      'How can a static frontend stay automatically synchronized with GitHub pushes without exposing private credentials or hitting unauthenticated rate limits?',
    background:
      'Unauthenticated GitHub API requests are capped at 60 requests per hour per IP. Naive per-component fetching quickly exhausts the quota.',
    methodology: [
      'Consolidate user, repository, and public event requests into a single cached sync bundle.',
      'Inspect X-RateLimit-Remaining and X-RateLimit-Reset response headers.',
      'Fall back gracefully to cached localStorage state when rate-limited or offline.',
    ],
    experiments: [
      'Benchmark request count reduction from N+3 calls down to 3 batched calls on initial load.',
    ],
    findings: [
      'A 5-minute TTL localStorage cache plus conditional README fetching on detail pages keeps normal browsing well within public quotas.',
    ],
    references: [
      { label: 'GitHub REST API Documentation — Rate Limiting', url: 'https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api' },
    ],
  },
  {
    slug: 'foundational-reading-log',
    title: 'Annotated Reading Notes: Statistical Learning & Quantitative Systems',
    section: 'Research Papers and Notes',
    classification: 'Study Note',
    summary:
      'Structured synthesis of foundational papers and textbooks shaping my undergraduate study in AI, ML, and quantitative modeling.',
    date: '2026-11',
    tags: ['Literature Review', 'Study Notes', 'AI/ML'],
    researchQuestion:
      'What shared mathematical threads connect modern deep learning optimization and classical statistical modeling?',
    background:
      'Reading primary papers alongside implementation exercises helps bridge abstract equations with working Python code.',
    methodology: [
      'Summarize core assumptions, derivations, and failure modes for each reference.',
      'Separate verified theoretical results from personal empirical replications.',
    ],
    experiments: [
      'Maintain reproducible study notes linked to personal Python implementations as they are completed.',
    ],
    findings: [
      'Convexity, conditioning, and generalization bounds recur across both ML optimization and quantitative portfolio construction.',
    ],
    references: [
      { label: 'Bishop, C. — Pattern Recognition and Machine Learning' },
      { label: 'Goodfellow, Bengio & Courville — Deep Learning' },
    ],
  },
];
