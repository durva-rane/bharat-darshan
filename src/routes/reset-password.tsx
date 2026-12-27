import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { KeyRound } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";

import { Field, FormError, SubmitButton } from "@/components/site/AuthFields";
import { Container } from "@/components/site/Layout";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { passwordSchema } from "@/lib/auth-schema";
import { auth, useAccountStatus, useCurrentProfile, useHydrated } from "@/lib/journal";

const schema = z
  .object({ password: passwordSchema, confirm: z.string() })
  .refine((v) => v.password === v.confirm, {
    path: ["confirm"],
    message: "The passwords don't match.",
  });

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Set a new password | Bharat Darshan" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const hydrated = useHydrated();
  const { authReady } = useAccountStatus();
  const profile = useCurrentProfile();

  return (
    <Container className="max-w-lg pt-32 pb-24">
      <p className="text-xs font-medium tracking-[0.32em] text-primary uppercase">Your account</p>
      <h1 className="mt-4 font-display text-4xl">Set a new password</h1>
      {!hydrated || !authReady ? (
        <Skeleton className="mt-8 h-56 w-full" aria-label="Checking your reset link" />
      ) : profile ? (
        <NewPasswordForm email={profile.email} />
      ) : (
        <div className="mt-8 grid gap-4 rounded-lg border border-border bg-card p-6">
          <p className="text-sm text-muted-foreground">
            This link has expired or has already been used. Reset links work once and only for a
            short time.
          </p>
          <Button asChild className="justify-self-start">
            <Link to="/login">Request a new link</Link>
          </Button>
        </div>
      )}
    </Container>
  );
}

function NewPasswordForm({ email }: { email: string }) {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<Partial<Record<"password" | "confirm" | "form", string>>>(
    {},
  );
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse({ password, confirm });
    if (!parsed.success) {
      const next: typeof errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as "password" | "confirm";
        next[key] ??= issue.message;
      }
      return setErrors(next);
    }
    setErrors({});
    setBusy(true);
    const result = await auth.updatePassword(parsed.data.password);
    setBusy(false);
    if (!result.ok) return setErrors({ form: result.error });
    toast("Password updated");
    void navigate({ to: "/journal" });
  };

  return (
    <form onSubmit={submit} noValidate className="mt-8 grid gap-4">
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        <KeyRound className="size-4 text-primary" aria-hidden="true" /> For {email}
      </p>
      {/* Lets password managers file the new password under the right account. */}
      <input type="email" autoComplete="username" value={email} readOnly hidden />
      <Field
        id="new-password"
        label="New password"
        type="password"
        autoComplete="new-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={errors.password}
        help="At least 8 characters."
      />
      <Field
        id="confirm-password"
        label="Confirm new password"
        type="password"
        autoComplete="new-password"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
        error={errors.confirm}
      />
      <FormError message={errors.form} />
      <SubmitButton busy={busy}>{busy ? "Saving…" : "Save new password"}</SubmitButton>
    </form>
  );
}
