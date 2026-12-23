export const DEFAULT_INTERNAL_PORTAL_PATH = '/employee/workspace' as const;

export function buildInternalPortalUrl(
  targetPath: string = DEFAULT_INTERNAL_PORTAL_PATH,
  frontendOrigin: string = process.env.NEXT_PUBLIC_FRONTEND_URL ?? ''
): string {
  const cleanOrigin = frontendOrigin.replace(/\/+$/, '');
  const cleanPath = targetPath.startsWith('/') ? targetPath : `/${targetPath}`;
  return cleanOrigin ? `${cleanOrigin}${cleanPath}` : cleanPath;
}
