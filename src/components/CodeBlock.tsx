import { useState } from 'react';
import { Clipboard, Check } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  language?: string;
}

export function CodeBlock({ code, language = 'css' }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group min-w-0">
      <div className="absolute top-3 right-3 z-10">
        <button
          onClick={handleCopy}
          className="p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-white/10"
          title="Copy to clipboard"
        >
          {copied ? (
            <Check size={16} style={{ color: 'var(--success)' }} />
          ) : (
            <Clipboard size={16} className="text-[var(--text-muted)]" />
          )}
        </button>
      </div>
      {copied && (
        <div className="absolute top-3 right-14 z-10 text-xs font-medium px-2 py-1 rounded bg-[var(--accent-primary)] text-white">
          Copied!
        </div>
      )}
      <pre className={`w-full min-w-0 max-w-full rounded-xl p-5 overflow-x-auto text-sm leading-relaxed language-${language}`} style={{ background: 'var(--bg-code)' }}>
        <code className="font-mono whitespace-pre-wrap break-words">{code}</code>
      </pre>
    </div>
  );
}
