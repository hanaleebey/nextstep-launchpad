/**
 * Resolve the only destination Supabase may put in an auth email link.
 * VITE_PUBLIC_APP_URL is useful when a local sign-up should return to the
 * published app; otherwise confirmation returns to the current app origin.
 */
export function getEmailRedirectTo(
  configuredAppUrl: string | undefined,
  currentOrigin: string,
): string {
  const configured = configuredAppUrl?.trim();
  const value = configured || currentOrigin;
  const label = configured ? "VITE_PUBLIC_APP_URL" : "The app origin";

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`${label} must be a full URL, such as https://executive-coach-app.lovable.app.`);
  }

  const validProtocol = url.protocol === "https:" || url.protocol === "http:";
  if (!validProtocol || url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
    throw new Error(`${label} must be an HTTP(S) origin without a path, query, or fragment.`);
  }

  return url.origin;
}
