import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Info, Loader2, LogOut, MailCheck, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { z } from "zod";

import { Field, FormError, SubmitButton } from "@/components/site/AuthFields";
import { Container } from "@/components/site/Layout";
import { Photo } from "@/components/site/Photo";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { passwordSchema } from "@/lib/auth-schema";
import {
  auth,
  journalSize,
  useAccountStatus,
  useCurrentProfile,
  useHydrated,
  useJournal,
} from "@/lib/journal";

const emailSchema = z
  .string()
  .trim()
  .min(1, "Enter your email.")
  .email("Enter a valid email address.");

const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter at least 2 characters.")
    .max(60, "Keep your name under 60 characters."),
  email: emailSchema,
  password: passwordSchema,
});
const signInSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Enter your password."),
});

type Errors = Partial<Record<"name" | "email" | "password" | "form", string>>;

function fieldErrors(issues: { path: PropertyKey[]; message: string }[]): Errors {
  const next: Errors = {};
  for (const issue of issues) {
    const key = issue.path[0] as keyof Errors;
    next[key] ??= issue.message;
  }
  return next;
}

export const Route = createFileRoute("/login")({
  loader: async () => {
    const { photoFor } = await import("@/content/media");
    return { photo: photoFor("Udaipur") };
  },
  head: () => ({
    meta: [
      { title: "Sign in or create an account | Bharat Darshan" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const { photo } = Route.useLoaderData();
  const hydrated = useHydrated();
  const profile = useCurrentProfile();
  const { configured } = useAccountStatus();
  const data = useJournal();
  const navigate = useNavigate();
  const [signingOut, setSigningOut] = useState(false);
  const [confirmEmail, setConfirmEmail] = useState<string | null>(null);
  useEffect(() => auth.prepare(), []);
  const guestItems = profile ? 0 : journalSize(data);

  const welcome = (message: string) => {
    toast(message);
    void navigate({ to: "/journal" });
  };

  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="relative hidden lg:block">
        <Photo photo={photo} alt="" large eager credit />
        <div className="absolute inset-0 bg-linear-to-r from-transparent to-background" />
      </div>
      <Container className="flex max-w-xl flex-col justify-center pt-28 pb-16">
        <p className="text-xs font-medium tracking-[0.32em] text-primary uppercase">
          My travel journal
        </p>
        <h1 className="mt-4 font-display text-4xl md:text-5xl">
          {profile ? `Namaste, ${profile.name}` : "Keep your journey"}
        </h1>

        <p className="mt-6 flex gap-3 rounded-lg border border-border bg-card/60 p-4 text-sm leading-relaxed text-muted-foreground">
          <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <span>
            {configured
              ? "With an account, your favourites, trips, notes and photos are saved securely and sync between your devices. Only you can see them."
              : "Accounts aren't available on this copy of the site. You can still use the journal as a guest; it's saved in this browser."}
          </span>
        </p>

        {!hydrated ? (
          <Skeleton className="mt-8 h-64 w-full" />
        ) : profile ? (
          <div className="mt-8 rounded-lg border border-border bg-card p-6">
            <p className="flex flex-wrap items-center gap-2">
              <UserRound className="size-4 text-primary" aria-hidden="true" /> Signed in as{" "}
              <strong>{profile.name}</strong> ({profile.email})
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild>
                <Link to="/journal">Open my journal</Link>
              </Button>
              <Button
                variant="outline"
                disabled={signingOut}
                onClick={() => {
                  setSigningOut(true);
                  void auth.signOut().then(() => {
                    setSigningOut(false);
                    toast("Signed out. Your journal is safe in your account.");
                  });
                }}
              >
                {signingOut ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <LogOut className="size-4" />
                )}
                Sign out
              </Button>
            </div>
          </div>
        ) : !configured ? (
          <Button asChild className="mt-8 w-fit">
            <Link to="/journal">Open the journal as a guest</Link>
          </Button>
        ) : confirmEmail ? (
          <CheckEmail email={confirmEmail} onBack={() => setConfirmEmail(null)} />
        ) : (
          <>
            <GoogleSignIn />
            <Tabs defaultValue="register" className="mt-8">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="register">Create an account</TabsTrigger>
                <TabsTrigger value="signin">Sign in</TabsTrigger>
              </TabsList>
              <TabsContent value="register" className="mt-6">
                <RegisterForm
                  guestItems={guestItems}
                  onSignedIn={(name) => welcome(`Welcome, ${name}`)}
                  onConfirm={setConfirmEmail}
                />
              </TabsContent>
              <TabsContent value="signin" className="mt-6">
                <SignInForm
                  onDone={() => welcome("Welcome back")}
                  onUnconfirmed={setConfirmEmail}
                />
              </TabsContent>
            </Tabs>
          </>
        )}
      </Container>
    </div>
  );
}

function RegisterForm({
  guestItems,
  onSignedIn,
  onConfirm,
}: {
  guestItems: number;
  onSignedIn: (name: string) => void;
  onConfirm: (email: string) => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = registerSchema.safeParse({ name, email, password });
    if (!parsed.success) return setErrors(fieldErrors(parsed.error.issues));
    setErrors({});
    setBusy(true);
    const result = await auth.signUp(parsed.data.name, parsed.data.email, parsed.data.password);
    setBusy(false);
    if (!result.ok) return setErrors({ form: result.error });
    if (result.needsConfirmation) onConfirm(parsed.data.email);
    else onSignedIn(parsed.data.name);
  };

  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      <Field
        id="reg-name"
        label="Name"
        autoComplete="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        error={errors.name}
      />
      <Field
        id="reg-email"
        label="Email"
        type="email"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={errors.email}
        help="We'll send a link to confirm it's you."
      />
      <Field
        id="reg-password"
        label="Password"
        type="password"
        autoComplete="new-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={errors.password}
        help="At least 8 characters."
      />
      {guestItems > 0 && (
        <p className="text-sm text-muted-foreground">
          The {guestItems} {guestItems === 1 ? "item" : "items"} you saved as a guest will move into
          your account when you first sign in.
        </p>
      )}
      <FormError message={errors.form} />
      <SubmitButton busy={busy}>{busy ? "Creating account…" : "Create account"}</SubmitButton>
    </form>
  );
}

function SignInForm({
  onDone,
  onUnconfirmed,
}: {
  onDone: () => void;
  onUnconfirmed: (email: string) => void;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [forgot, setForgot] = useState(false);

  if (forgot) return <ForgotPassword initialEmail={email} onBack={() => setForgot(false)} />;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = signInSchema.safeParse({ email, password });
    if (!parsed.success) return setErrors(fieldErrors(parsed.error.issues));
    setErrors({});
    setBusy(true);
    const result = await auth.signIn(parsed.data.email, parsed.data.password);
    setBusy(false);
    if (result.ok) return onDone();
    if (/confirm your email/i.test(result.error)) return onUnconfirmed(parsed.data.email);
    setErrors({ form: result.error });
  };

  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      <Field
        id="signin-email"
        label="Email"
        type="email"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={errors.email}
      />
      <Field
        id="signin-password"
        label="Password"
        type="password"
        autoComplete="current-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={errors.password}
      />
      <FormError message={errors.form} />
      <SubmitButton busy={busy}>{busy ? "Signing in…" : "Sign in"}</SubmitButton>
      <button
        type="button"
        className="justify-self-start text-sm font-medium text-primary hover:underline"
        onClick={() => setForgot(true)}
      >
        Forgot your password?
      </button>
    </form>
  );
}

function ForgotPassword({ initialEmail, onBack }: { initialEmail: string; onBack: () => void }) {
  const [email, setEmail] = useState(initialEmail);
  const [error, setError] = useState<string | undefined>();
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = emailSchema.safeParse(email);
    if (!parsed.success) return setError(parsed.error.issues[0]?.message);
    setError(undefined);
    setBusy(true);
    const result = await auth.sendPasswordReset(parsed.data);
    setBusy(false);
    if (!result.ok) return setError(result.error);
    setSent(parsed.data);
  };

  if (sent)
    return (
      <div className="grid gap-4 rounded-lg border border-border bg-card p-6" role="status">
        <p className="flex items-center gap-2 font-medium">
          <MailCheck className="size-4 text-primary" aria-hidden="true" /> Check your inbox
        </p>
        <p className="text-sm text-muted-foreground">
          If there's an account for <strong>{sent}</strong>, we've sent a link to set a new
          password. It may take a minute to arrive.
        </p>
        <Button variant="outline" className="justify-self-start" onClick={onBack}>
          Back to sign in
        </Button>
      </div>
    );

  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      <p className="text-sm text-muted-foreground">
        Enter your email and we'll send you a link to set a new password.
      </p>
      <Field
        id="reset-email"
        label="Email"
        type="email"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={error}
      />
      <SubmitButton busy={busy}>{busy ? "Sending…" : "Send reset link"}</SubmitButton>
      <button
        type="button"
        className="justify-self-start text-sm font-medium text-primary hover:underline"
        onClick={onBack}
      >
        Back to sign in
      </button>
    </form>
  );
}

function CheckEmail({ email, onBack }: { email: string; onBack: () => void }) {
  const [busy, setBusy] = useState(false);
  return (
    <div className="mt-8 grid gap-4 rounded-lg border border-border bg-card p-6" role="status">
      <p className="flex items-center gap-2 font-medium">
        <MailCheck className="size-4 text-primary" aria-hidden="true" /> Confirm your email
      </p>
      <p className="text-sm text-muted-foreground">
        We've sent a link to <strong>{email}</strong>. Open it to finish creating your account, then
        you'll be signed in.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button
          variant="outline"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            const result = await auth.resendConfirmation(email);
            setBusy(false);
            if (result.ok) toast("Confirmation email sent again");
            else toast.error(result.error);
          }}
        >
          {busy && <Loader2 className="size-4 animate-spin" />}
          Send the link again
        </Button>
        <Button variant="ghost" onClick={onBack}>
          Back
        </Button>
      </div>
    </div>
  );
}

/** Shown only when Google sign-in is switched on in Supabase, so it never leads nowhere. */
function GoogleSignIn() {
  const [enabled, setEnabled] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | undefined>();

  useEffect(() => {
    let live = true;
    void auth.providers().then((p) => live && setEnabled(p.google));
    return () => {
      live = false;
    };
  }, []);

  if (!enabled) return null;
  return (
    <div className="mt-8 grid gap-3">
      <Button
        variant="outline"
        size="lg"
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          setError(undefined);
          const result = await auth.signInWithGoogle();
          // On success the browser is already leaving for Google.
          if (!result.ok) {
            setBusy(false);
            setError(result.error);
          }
        }}
      >
        {busy ? <Loader2 className="size-4 animate-spin" /> : <GoogleMark />}
        Continue with Google
      </Button>
      <FormError message={error} />
      <p className="flex items-center gap-3 text-xs tracking-[0.2em] text-muted-foreground uppercase">
        <span className="h-px flex-1 bg-border" /> or use email{" "}
        <span className="h-px flex-1 bg-border" />
      </p>
    </div>
  );
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.7z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24z"
      />
      <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6h-4a12 12 0 0 0 0 10.8l4-3.1z" />
      <path
        fill="#EA4335"
        d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9z"
      />
    </svg>
  );
}
