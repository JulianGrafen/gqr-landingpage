import { MDXRemote } from 'next-mdx-remote/rsc';
import type { ReactNode } from 'react';

type DeepinfoTableProps = {
  header: string[];
  rows: string[][];
};

const CELL_CLASS = 'border-b border-white/10 px-4 py-3.5 align-top sm:px-5';

/** Zellen enthalten nur Inline-Markdown, daher ohne umschließenden Absatz. */
const INLINE_COMPONENTS = { p: ({ children }: { children?: ReactNode }) => <>{children}</> };

function InlineMarkdown({ source }: { source: string }) {
  return <MDXRemote source={source} components={INLINE_COMPONENTS} />;
}

/** Datentabelle in Wissensartikeln (Stil wie ComparisonTable, tone="dark"). */
export function DeepinfoTable({ header, rows }: DeepinfoTableProps) {
  return (
    <div className="my-6 overflow-x-auto rounded-2xl border border-white/10">
      <table className="w-full min-w-[28rem] border-separate border-spacing-0 bg-gqr-surface/80 text-left text-sm leading-relaxed">
        <thead>
          <tr>
            {header.map((cell) => (
              <th key={cell} scope="col" className={`${CELL_CLASS} bg-gqr-raised font-bold text-gqr-text`}>
                <InlineMarkdown source={cell} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([rowHeader, ...cells]) => (
            <tr key={rowHeader}>
              <th scope="row" className={`${CELL_CLASS} font-semibold text-gqr-soft`}>
                <InlineMarkdown source={rowHeader} />
              </th>
              {cells.map((cell, index) => (
                <td key={header[index + 1]} className={`${CELL_CLASS} text-gqr-muted`}>
                  <InlineMarkdown source={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
