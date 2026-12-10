/**
 * Giriş akışıyla ilgili yönlendirmeler tek yerde.
 * Önceden aynı kod 5 farklı dosyada kopyalanmıştı ve bazılarında yedek adreste /api eksikti.
 */

export const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3000/api";

const REDIRECT_KEY = "authRedirect";

/** Backend'in Google OAuth başlangıç adresi. */
export function googleLoginUrl(): string {
  return `${BACKEND_URL}/auth/google`;
}

/** Kullanıcıyı giriş sayfasına gönderir; girişten sonra `returnTo` sayfasına dönülür. */
export function goToLogin(returnTo?: string): void {
  if (returnTo) {
    sessionStorage.setItem(REDIRECT_KEY, returnTo);
  }
  window.location.href = "/login";
}

/** Girişten sonra gidilecek sayfayı okur ve kaydı siler. */
export function takeRedirectPath(fallback = "/discover"): string {
  const saved = sessionStorage.getItem(REDIRECT_KEY);
  if (saved) {
    sessionStorage.removeItem(REDIRECT_KEY);
    return saved;
  }
  return fallback;
}
