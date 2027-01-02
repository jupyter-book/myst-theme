import { DocumentDuplicateIcon, CheckIcon } from '@heroicons/react/24/outline';
import { useEffect, useRef, useState } from 'react';
import classNames from 'classnames';

export function CopyIcon({ text, className }: { text: string; className?: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const latestAttempt = useRef(0);
  const copied = status === 'copied';
  const failed = status === 'failed';
  const label = failed ? 'Copy failed. Try again' : 'Copy code to clipboard';

  useEffect(() => {
    // Ignore pending writes for the previous code block.
    latestAttempt.current += 1;
    setStatus('idle');
  }, [text]);

  useEffect(() => {
    if (status === 'idle') return;
    const timer = setTimeout(() => setStatus('idle'), 3000);
    return () => clearTimeout(timer);
  }, [status]);

  const onClick = async () => {
    if (copied) return;
    const attempt = ++latestAttempt.current;
    try {
      await navigator.clipboard.writeText(text);
      if (attempt === latestAttempt.current) setStatus('copied');
    } catch {
      if (attempt === latestAttempt.current) setStatus('failed');
    }
  };
  return (
    <button
      type="button"
      title={copied ? 'Copied!!' : failed ? label : 'Copy to Clipboard'}
      className={classNames(
        'inline-flex items-center opacity-0 group-hover:opacity-100 hover:opacity-100 focus:opacity-100 active:opacity-100 cursor-pointer ml-2',
        'transition-color duration-200 ease-in-out',
        {
          'text-myst-link-underline hover:text-myst-link-hover': !copied,
          'text-myst-success': copied,
        },
        className,
      )}
      onClick={onClick}
      aria-label={copied ? 'Copied' : label}
    >
      {failed && <span role="status">Copy failed</span>}
      {copied ? (
        <CheckIcon width={24} height={24} className="text-success" />
      ) : (
        <DocumentDuplicateIcon width={24} height={24} />
      )}
    </button>
  );
}
