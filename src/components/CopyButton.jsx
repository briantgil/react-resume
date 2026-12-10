import React, { useState } from 'react';

export function CopyButton({ textToCopy, label = 'Copy', copiedLabel = 'Copied!' }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text:', err);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`btn btn-sm d-inline-flex align-items-center gap-2 transition-all ${
        copied ? 'btn-success' : 'btn-outline-primary'
      }`}
      style={{
        borderRadius: '999px',
        transform: copied ? 'scale(1.05)' : 'scale(1)',
        transition: 'all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)',
      }}
      aria-label={copied ? copiedLabel : label}
    >
      <span>{copied ? '✨' : '📋'}</span>
      <span className="fw-semibold">{copied ? copiedLabel : label}</span>
    </button>
  );
}

