import { CopyButton } from './CopyButton';

export default function ContactBadge() {
  const email = 'hello@example.com';

  return (
    <div className="d-inline-flex align-items-center gap-3 p-2 ps-3 border rounded-pill bg-light shadow-sm">
      <span className="font-monospace small text-muted">{email}</span>
      <CopyButton textToCopy={email} label="Copy Email" copiedLabel="Copied!" />
    </div>
  );
}

