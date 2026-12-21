/**
 * Central Profile & Editable Placeholder Configuration
 * ----------------------------------------------------
 * Update the placeholder fields below with your verified personal links and files.
 * Any field marked `isPlaceholder: true` is clearly surfaced in the UI as editable
 * rather than presented as fabricated contact data or unverified claims.
 */

export interface EditableField<T> {
  value: T;
  isPlaceholder: boolean;
  placeholderNote?: string;
}

export const PROFILE = {
  name: 'Balaji Bonthu',
  shortName: 'Balaji Bonthu',
  handle: 'BONTHUBALAJI',
  githubUsername: import.meta.env.VITE_GITHUB_USERNAME || 'BONTHUBALAJI',
  githubUrl: 'https://github.com/BONTHUBALAJI',
  taskSourceRepo: 'nst-org/steam-bell-92-python-mini-project',
  photoUrl: '/photo.jpg',
  location: 'Bengaluru',
  hometown: 'Amalapuram',
  college: 'Newton School of Technology (S-VYASA)',
  studying: ['Python', 'HTML5', 'CSS'],
  sportsInterests: ['Cricket', 'Volleyball', 'Kabaddi'],
  headline: 'Building at the intersection of Intelligence and Imagination.',
  subheadline:
    "I'm Balaji Bonthu, a student at Newton School of Technology (S-VYASA) in Bengaluru studying Python, HTML5, and CSS while exploring AI, Machine Learning, and Quantitative Research.",
  positioning:
    'I explore the intersection of Artificial Intelligence, Engineering, Mathematics, and Technology to build things that matter.',
  roles: [
    'Computer Science Engineering Student',
    'Python, HTML5 & CSS Learner',
    'AI & Machine Learning Enthusiast',
    'Aspiring Quantitative Researcher',
    'Open Source Contributor',
    'Technology Explorer',
  ],
  education: {
    degree: 'B.Tech Computer Science Engineering — Artificial Intelligence and Machine Learning',
    institution: 'Newton School of Technology (S-VYASA)',
    city: 'Bengaluru',
    specialization: 'Artificial Intelligence and Machine Learning',
  },
  email: {
    value: 'balajibonthu32@gmail.com',
    isPlaceholder: false,
  } satisfies EditableField<string>,
  // --- Clearly Identified Editable Placeholders ---
  linkedin: {
    value: 'https://www.linkedin.com/in/your-linkedin-handle',
    isPlaceholder: true,
    placeholderNote: 'Update PROFILE.linkedin in src/config/profile.ts',
  } satisfies EditableField<string>,
  resume: {
    value: '/resume.pdf',
    isPlaceholder: true,
    placeholderNote: 'Place your PDF at public/resume.pdf and set isPlaceholder: false',
  } satisfies EditableField<string>,
  availability: {
    value: {
      active: true,
      label: 'Status configurable in profile.ts (e.g., Open to Research & Internships)',
    },
    isPlaceholder: true,
    placeholderNote: 'Update PROFILE.availability in src/config/profile.ts',
  } satisfies EditableField<{ active: boolean; label: string }>,
} as const;
