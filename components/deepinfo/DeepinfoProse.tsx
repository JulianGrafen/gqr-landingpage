import { MDXRemote } from 'next-mdx-remote/rsc';
import { DeepinfoTable } from '@/components/deepinfo/DeepinfoTable';
import { deepinfoMdxComponents } from '@/components/deepinfo/mdx-components';
import { splitMarkdownTables } from '@/lib/wissen/split-markdown-tables';

type DeepinfoProseProps = {
  source: string;
};

export function DeepinfoProse({ source }: DeepinfoProseProps) {
  return (
    <>
      {splitMarkdownTables(source).map((segment, index) =>
        segment.kind === 'table' ? (
          <DeepinfoTable key={index} header={segment.header} rows={segment.rows} />
        ) : (
          <MDXRemote key={index} source={segment.source} components={deepinfoMdxComponents} />
        ),
      )}
    </>
  );
}
