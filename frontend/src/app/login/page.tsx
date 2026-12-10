"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BACKEND_URL, googleLoginUrl, takeRedirectPath } from "@/lib/auth-redirect";

type Mode = "login" | "register";

interface AuthResponse {
  accessToken: string;
}

/**
 * E-posta/şifre ile giriş ve kayıt.
 *
 * Not: Burada ortak `apiClient` yerine düz axios kullanıyoruz. apiClient 401 cevabı gelince
 * kullanıcıyı otomatik çıkış yaptırıp ana sayfaya atıyor; yanlış şifre de 401 döndüğü için
 * kullanıcı hata mesajını göremeden sayfadan atılırdı.
 */
export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const body =
        mode === "login" ? { email, password } : { email, password, displayName };
      const { data } = await axios.post<AuthResponse>(`${BACKEND_URL}/auth/${mode}`, body);

      // Backend'in verdiği JWT'yi next-auth oturumuna çeviriyoruz. Google girişindeki
      // /auth/callback sayfası da aynısını yapıyor (src/auth.ts → CredentialsProvider).
      const result = await signIn("credentials", { token: data.accessToken, redirect: false });
      if (!result?.ok) {
        setError("Session could not be started. Please try again.");
        return;
      }
      router.push(takeRedirectPath());
    } catch (err) {
      setError(readErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md border-4 border-border shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <CardHeader>
          <CardTitle className="text-2xl font-black">
            {mode === "login" ? "Log in" : "Create an account"}
          </CardTitle>
          <CardDescription>
            {mode === "login"
              ? "Welcome back to CommunityHub."
              : "Join CommunityHub with your email address."}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <form onSubmit={handleSubmit} className="space-y-3">
            {mode === "register" && (
              <div className="space-y-1">
                <label htmlFor="displayName" className="text-sm font-bold">Name</label>
                <Input
                  id="displayName"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  minLength={2}
                  maxLength={50}
                  required
                  autoComplete="name"
                />
              </div>
            )}

            <div className="space-y-1">
              <label htmlFor="email" className="text-sm font-bold">Email</label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="password" className="text-sm font-bold">Password</label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={mode === "register" ? 8 : 1}
                maxLength={72}
                required
                autoComplete={mode === "login" ? "current-password" : "new-password"}
              />
              {mode === "register" && (
                <p className="text-xs text-muted-foreground">At least 8 characters.</p>
              )}
            </div>

            {error && (
              <p role="alert" className="text-sm font-bold text-red-600">
                {error}
              </p>
            )}

            <Button type="submit" className="w-full font-bold border-2" disabled={isSubmitting}>
              {isSubmitting ? "Please wait..." : mode === "login" ? "Log in" : "Create account"}
            </Button>
          </form>

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="h-px flex-1 bg-border" /> or <span className="h-px flex-1 bg-border" />
          </div>

          <Button
            type="button"
            variant="neutral"
            className="w-full font-bold border-2"
            onClick={() => {
              window.location.href = googleLoginUrl();
            }}
          >
            Continue with Google
          </Button>

          <p className="text-sm text-center">
            {mode === "login" ? "No account yet? " : "Already have an account? "}
            <button
              type="button"
              className="font-bold underline"
              onClick={() => {
                setMode(mode === "login" ? "register" : "login");
                setError(null);
              }}
            >
              {mode === "login" ? "Sign up" : "Log in"}
            </button>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

/** Backend hata cevabından kullanıcıya gösterilecek mesajı çıkarır. */
function readErrorMessage(err: unknown): string {
  if (axios.isAxiosError(err)) {
    const message = err.response?.data?.message;
    // ValidationPipe birden fazla hatayı dizi olarak döndürür.
    if (Array.isArray(message)) return message.join(" ");
    if (typeof message === "string") return message;
    if (!err.response) return "Cannot reach the server. Is the backend running?";
  }
  return "Something went wrong. Please try again.";
}
