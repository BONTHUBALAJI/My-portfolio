export interface ParsedMarkdownFile {
  frontmatter: Record<string, string | string[]>;
  body: string;
}

export function parseFrontmatterMarkdown(raw: string): ParsedMarkdownFile {
  const normalized = raw.replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) {
    return { frontmatter: {}, body: normalized.trim() };
  }

  const endIndex = normalized.indexOf('\n---\n', 4);
  if (endIndex === -1) {
    return { frontmatter: {}, body: normalized.trim() };
  }

  const headerBlock = normalized.slice(4, endIndex);
  const body = normalized.slice(endIndex + 5).trim();
  const frontmatter: Record<string, string | string[]> = {};

  for (const line of headerBlock.split('\n')) {
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    const rawVal = line.slice(colonIdx + 1).trim();

    if (rawVal.startsWith('[') && rawVal.endsWith(']')) {
      frontmatter[key] = rawVal
        .slice(1, -1)
        .split(',')
        .map((s) => s.trim().replace(/^['"]|['"]$/g, ''))
        .filter(Boolean);
    } else {
      frontmatter[key] = rawVal.replace(/^['"]|['"]$/g, '');
    }
  }

  return { frontmatter, body };
}

export function extractReadmeSections(markdown: string): {
  summary: string;
  sections: { heading: string; content: string }[];
} {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const sections: { heading: string; content: string }[] = [];
  let currentHeading = 'Overview';
  let buffer: string[] = [];

  for (const line of lines) {
    const hMatch = line.match(/^#{1,3}\s+(.+)/);
    if (hMatch) {
      if (buffer.join('\n').trim()) {
        sections.push({ heading: currentHeading, content: buffer.join('\n').trim() });
      }
      currentHeading = hMatch[1].trim();
      buffer = [];
    } else {
      buffer.push(line);
    }
  }

  if (buffer.join('\n').trim()) {
    sections.push({ heading: currentHeading, content: buffer.join('\n').trim() });
  }

  const firstParagraph =
    sections
      .find((s) => s.content.length > 0)
      ?.content.split('\n\n')[0]
      .replace(/[#>*`[\]]/g, '')
      .trim() || '';

  return {
    summary: firstParagraph.slice(0, 260),
    sections,
  };
}
