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
  name: 'BONTU BALAJI',
  shortName: 'Balaji Bonthu',
  handle: 'BONTHUBALAJI',
  githubUsername: import.meta.env.VITE_GITHUB_USERNAME || 'BONTHUBALAJI',
  githubUrl: 'https://github.com/BONTHUBALAJI',
  photoUrl: '/photo.jpg',
  location: 'Bengaluru, India',
  hometown: 'Amalapuram, Andhra Pradesh',
  headline: 'Building at the intersection of Intelligence and Imagination.',
  subheadline:
    "I'm BONTU BALAJI, a Computer Science student exploring AI, Machine Learning, Quantitative Research, and Software Engineering.",
  positioning:
    'I explore the intersection of Artificial Intelligence, Engineering, Mathematics, and Technology to build things that matter.',
  roles: [
    'Computer Science Engineering Student',
    'AI & Machine Learning Enthusiast',
    'Python Developer',
    'Aspiring Quantitative Researcher',
    'Open Source Contributor',
    'Technology Explorer',
  ],
  education: {
    degree: 'B.Tech Computer Science Engineering — Artificial Intelligence and Machine Learning',
    institution: 'Newton School of Technology (S-VYASA), Bengaluru',
    specialization: 'Artificial Intelligence and Machine Learning',
  },
  openSourcePullRequests: [
    {
      pr: 33,
      task: 'F1',
      title: 'Pygame-Chess Readme explained',
      description: 'Summary of the game Readme with supporting quotes.',
      url: 'https://github.com/nst-org/steam-bell-92-python-mini-project/pull/33',
    },
    {
      pr: 43,
      task: 'F2',
      title: 'Service-worker path check',
      description: 'Verifies that precached file paths exist.',
      url: 'https://github.com/nst-org/steam-bell-92-python-mini-project/pull/43',
    },
    {
      pr: 42,
      task: 'F3',
      title: 'Round 3 task evidence',
      description: 'Evidence documented for task F3-0207.',
      url: 'https://github.com/nst-org/steam-bell-92-python-mini-project/pull/42',
    },
    {
      pr: 44,
      task: 'F4',
      title: 'Safer number input',
      description: 'Rejects nan and inf in get_float.',
      url: 'https://github.com/nst-org/steam-bell-92-python-mini-project/pull/44',
    },
    {
      pr: 45,
      task: 'F5',
      title: 'Armstrong checker example',
      description: 'Worked example added in the introductory guide.',
      url: 'https://github.com/nst-org/steam-bell-92-python-mini-project/pull/45',
    },
  ],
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
