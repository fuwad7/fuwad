import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { CrossfadeIcon } from '../motion/MotionPrimitives';

interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  dark?: boolean;
  className?: string;
}

/**
 * Implements:
 * - Principle 01: Pulse to Confirm
 * - Principle 03: Crossfade Icons with Blur (Copy <-> Check)
 * - Principle 08: Fitts's Law (min 44px touch target)
 */
export function CopyButton({
  text,
  label = 'Copy',
  copiedLabel = 'Copied',
  dark = false,
  className = '',
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? copiedLabel : label}
      className={`inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border px-3.5 py-2 font-mono text-xs font-medium tracking-tight transition-colors duration-[150ms] cursor-pointer ${
        dark
          ? 'border-[#2E2E2E] bg-[#171717] text-[#F5F5F3] hover:border-[#737373] hover:bg-[#292929]'
          : 'border-[#D4D4D4] bg-[#FFFFFF] text-[#0B0B0B] hover:border-[#0B0B0B] hover:bg-[#EFEFED]'
      } ${copied ? 'animate-pulse-confirm' : ''} ${className}`}
    >
      <CrossfadeIcon
        activeKey={copied ? 'check' : 'copy'}
        iconA={<Copy className="h-3.5 w-3.5" aria-hidden="true" />}
        iconB={<Check className="h-3.5 w-3.5" aria-hidden="true" />}
        keyA="copy"
        keyB="check"
      />
      <span>{copied ? copiedLabel : label}</span>
      <span className="sr-only" aria-live="polite">
        {copied ? `${copiedLabel} to clipboard` : ''}
      </span>
    </button>
  );
}

