import React, { useMemo } from 'react';
import katex from 'katex';

interface FormulaRendererProps {
  latex: string;
  displayMode?: boolean;
  className?: string;
}

export const FormulaRenderer: React.FC<FormulaRendererProps> = ({
  latex,
  displayMode = false,
  className = '',
}) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return '';
    }
  }, [latex, displayMode]);

  if (!html) {
    return <code className={`font-mono text-sm ${className}`}>{latex}</code>;
  }

  return (
    <span
      className={`overflow-x-auto max-w-full ${displayMode ? 'block py-2' : 'inline-block align-middle'} ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
