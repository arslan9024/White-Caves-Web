import Link from 'next/link';
import { DEFAULT_INTERNAL_PORTAL_PATH } from '@/lib/portalRedirect.fp';

interface InternalPortalLinkProps {
  readonly targetPath?: string;
  readonly label?: string;
  readonly className?: string;
}

export function InternalPortalLink({
  targetPath = DEFAULT_INTERNAL_PORTAL_PATH,
  label = 'Open Internal Portal',
  className = 'inline-flex items-center rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800',
}: InternalPortalLinkProps) {
  const href = `/go/internal?to=${encodeURIComponent(targetPath)}`;
  return (
    <Link href={href} className={className}>
      {label}
    </Link>
  );
}
