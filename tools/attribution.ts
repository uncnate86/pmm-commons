export interface SourceNotice {
  repo: string;
  url: string;
  copyright: string;
  label: string;
}

export const MIT_TEXT = `MIT License

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.`;

export const SOURCE_NOTICES: Record<string, SourceNotice> = {
  'mia-ppp/PMM-Skills': {
    repo: 'mia-ppp/PMM-Skills',
    url: 'https://github.com/mia-ppp/PMM-Skills',
    copyright: 'Copyright (c) 2025 Corey Haines\nCopyright (c) 2026 Unhashed',
    label: 'Corey Haines and Unhashed',
  },
  'stefanoskarakasis/Product-Marketing-Skills': {
    repo: 'stefanoskarakasis/Product-Marketing-Skills',
    url: 'https://github.com/stefanoskarakasis/Product-Marketing-Skills',
    copyright: 'Copyright (c) 2026 Stefanos Karakasis',
    label: 'Stefanos Karakasis',
  },
  'adam-lagerhausen/b2b-marketing-skills': {
    repo: 'adam-lagerhausen/b2b-marketing-skills',
    url: 'https://github.com/adam-lagerhausen/b2b-marketing-skills',
    copyright: 'Copyright (c) 2026 Adam Lagerhausen',
    label: 'Adam Lagerhausen',
  },
};

export function creditRepo(credit: string | undefined): string | null {
  if (!credit) return null;
  const match = credit.match(/Adapted from\s+([^\s(]+)\s+\(MIT\)/i);
  if (!match) return null;
  return match[1] in SOURCE_NOTICES ? match[1] : null;
}

/** Markdown file placed inside an adapted item folder so its zip carries the notice. */
export function itemAttribution(credit: string): string {
  const repo = creditRepo(credit);
  if (!repo) return `# Attribution\n\n${credit}\n`;
  const notice = SOURCE_NOTICES[repo];
  return `# Attribution

This item is adapted from [\`${notice.repo}\`](${notice.url}), licensed under the MIT License.

Upstream copyright:

\`\`\`
${notice.copyright}
\`\`\`

Adapted for pmm-commons by Nathan Neely: rewritten and expanded into the pmm-commons \`SKILL.md\`, \`README.md\`, example, and eval format. See the repository's root \`THIRD_PARTY_NOTICES.md\` for the full list.

## License

\`\`\`
${MIT_TEXT}
\`\`\`
`;
}

/** Markdown notice placed inside a bundle zip so downloaded references carry attribution. */
export function bundleNotices(credits: (string | undefined)[]): string {
  const repos = [...new Set(credits.map(creditRepo).filter((repo): repo is string => Boolean(repo)))].sort();
  const lines: string[] = [];
  lines.push('# Third-party notices for this bundle');
  lines.push('');
  if (repos.length === 0) {
    lines.push('All skills in this bundle are original to pmm-commons and carry no third-party adaptations.');
    lines.push('');
    return lines.join('\n');
  }
  lines.push('This bundle includes references adapted from MIT-licensed repositories. The original copyright and permission notices are reproduced below.');
  lines.push('');
  for (const repo of repos) {
    const notice = SOURCE_NOTICES[repo];
    lines.push(`## Adapted from \`${notice.repo}\``);
    lines.push('');
    lines.push(`Source: ${notice.url}`);
    lines.push('');
    lines.push('```');
    lines.push(notice.copyright);
    lines.push('```');
    lines.push('');
  }
  lines.push('## MIT License');
  lines.push('');
  lines.push('```');
  lines.push(MIT_TEXT);
  lines.push('```');
  lines.push('');
  lines.push('Adaptations for pmm-commons by Nathan Neely. See the repository root `THIRD_PARTY_NOTICES.md` and each item folder `ATTRIBUTION.md` for details.');
  lines.push('');
  return lines.join('\n');
}
