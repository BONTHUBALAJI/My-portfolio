---
title: Linear Algebra & Optimization Foundations for ML
date: 2026-12-18
topic: AI/ML Concepts
tags: [Linear Algebra, Gradient Descent, Python, Mathematics]
summary: Revisiting eigenvalues, conditioning, and why curvature dictates step-size stability in gradient-based optimization.
---

### What I Focused On

Spent this cycle connecting abstract linear algebra concepts—specifically **symmetric positive-definite matrices**, **eigen-decomposition**, and **condition numbers**—directly to how gradient descent behaves in practice.

### Key Takeaways

- When a quadratic bowl is stretched unevenly across axes, the steepest local direction (negative gradient) does not point toward the minimum.
- Momentum acts like a low-pass filter across oscillating high-curvature directions while accumulating velocity along flat directions.
- Writing small NumPy experiments makes mathematical intuition concrete much faster than passive reading alone.
