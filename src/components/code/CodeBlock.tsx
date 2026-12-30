import { Highlight, type PrismTheme } from 'prism-react-renderer';
import { CopyButton } from '../buttons/CopyButton';

/**
 * Principle 14: All Shades the Same Hue
 * Strict monochromatic syntax highlighting palette using pure neutral grayscale tokens.
 */
const monochromePrismTheme: PrismTheme = {
  plain: {
    color: '#F5F5F3',
    backgroundColor: '#0B0B0B',
  },
  styles: [
    {
      types: ['comment', 'prolog', 'doctype', 'cdata'],
      style: { color: '#737373', fontStyle: 'italic' },
    },
    {
      types: ['punctuation', 'operator'],
      style: { color: '#A3A3A3' },
    },
    {
      types: ['keyword', 'atrule', 'selector', 'important', 'builtin'],
      style: { color: '#FFFFFF', fontWeight: '600' },
    },
    {
      types: ['string', 'char', 'attr-value', 'template-string'],
      style: { color: '#D4D4D4' },
    },
    {
      types: ['number', 'boolean', 'constant'],
      style: { color: '#E5E5E5', fontWeight: '500' },
    },
    {
      types: ['function', 'class-name', 'property', 'tag'],
      style: { color: '#FFFFFF' },
    },
    {
      types: ['variable', 'parameter'],
      style: { color: '#E5E5E5' },
    },
  ],
};

interface CodeBlockProps {
  code: string;
  language: string;
  title?: string;
  context?: string;
  showLineNumbers?: boolean;
}

export function CodeBlock({
  code,
  language,
  title,
  context,
  showLineNumbers = true,
}: CodeBlockProps) {
  const trimmedCode = code.trim();

  return (
    <div className="surface-dark overflow-hidden rounded-[4px] border border-[#2E2E2E] bg-[#0B0B0B] text-[#F5F5F3]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2E2E2E] bg-[#171717] px-4 py-2.5">
        <div className="min-w-0">
          {title && (
            <p className="truncate font-mono text-xs font-medium text-[#FFFFFF]">
              {title}
            </p>
          )}
          {context && (
            <p className="truncate font-mono text-[11px] text-[#A3A3A3]">
              {context}
            </p>
          )}
          {!title && !context && (
            <span className="font-mono text-xs uppercase tracking-wider text-[#A3A3A3]">
              {language}
            </span>
          )}
        </div>
        <CopyButton text={trimmedCode} label="Copy" copiedLabel="Copied" dark />
      </div>

      {/* Principle 22: Controlled horizontal scrolling strictly inside the code panel */}
      <div className="overflow-x-auto p-4">
        <Highlight theme={monochromePrismTheme} code={trimmedCode} language={language}>
          {({ className, style, tokens, getLineProps, getTokenProps }) => (
            <pre
              className={`${className} m-0 font-mono text-[13px] leading-[1.65]`}
              style={{ ...style, backgroundColor: 'transparent' }}
            >
              {tokens.map((line, i) => (
                <div key={i} {...getLineProps({ line })} className="table-row">
                  {showLineNumbers && (
                    <span className="table-cell select-none pr-4 text-right text-[#595959]">
                      {i + 1}
                    </span>
                  )}
                  <span className="table-cell">
                    {line.map((token, key) => (
                      <span key={key} {...getTokenProps({ token })} />
                    ))}
                  </span>
                </div>
              ))}
            </pre>
          )}
        </Highlight>
      </div>
    </div>
  );
}

