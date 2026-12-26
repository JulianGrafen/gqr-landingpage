export type MarkdownSegment =
  | { kind: 'mdx'; source: string }
  | { kind: 'table'; header: string[]; rows: string[][] };

const DIVIDER_ROW = /^\|(\s*:?-{3,}:?\s*\|)+\s*$/;

function isTableRow(line: string | undefined): line is string {
  return line !== undefined && line.startsWith('|');
}

function parseRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\||\|$/g, '')
    .split('|')
    .map((cell) => cell.trim());
}

/**
 * Trennt Pipe-Tabellen (GFM) vom übrigen MDX. MDX kennt nur CommonMark und gäbe sie sonst als
 * Rohtext aus. Eine Tabelle beginnt mit Kopfzeile + Trennzeile (`| --- | --- |`).
 */
export function splitMarkdownTables(source: string): MarkdownSegment[] {
  const lines = source.split('\n');
  const segments: MarkdownSegment[] = [];
  let buffer: string[] = [];

  const flush = () => {
    const mdx = buffer.join('\n').trim();
    if (mdx) segments.push({ kind: 'mdx', source: mdx });
    buffer = [];
  };

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (!isTableRow(line) || !DIVIDER_ROW.test(lines[index + 1] ?? '')) {
      buffer.push(line);
      continue;
    }

    flush();
    const rows: string[][] = [];
    let rowIndex = index + 2;
    while (isTableRow(lines[rowIndex])) {
      rows.push(parseRow(lines[rowIndex]));
      rowIndex += 1;
    }
    segments.push({ kind: 'table', header: parseRow(line), rows });
    index = rowIndex - 1;
  }

  flush();
  return segments;
}
