"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import type { FormState } from "@/lib/leads/schema";

/** Shown in place of the form after a successful submit; takes focus so screen readers announce it. */
export function FormSuccess({ message }: { message: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);
  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="status"
      className="rounded-xl border border-green-700/20 bg-green-50 p-6 outline-none sm:p-8"
    >
      <CheckCircle2 aria-hidden className="size-8 text-green-700" />
      <h2 className="mt-4 text-xl font-semibold">Message sent</h2>
      <p className="mt-2 text-text">{message}</p>
      <p className="mt-4 text-sm text-muted">
        A confirmation email is on its way. Meanwhile, you can{" "}
        <Link href="/our-capabilities" className="font-semibold text-brand-dark underline">
          explore our capabilities
        </Link>
        .
      </p>
    </div>
  );
}

/** Error summary at the top of the form; focused after a failed submit. */
export function FormErrorSummary({ state }: { state: FormState }) {
  const ref = useRef<HTMLDivElement>(null);
  const isError = state.status === "error";
  useEffect(() => {
    if (isError) ref.current?.focus();
  }, [state, isError]);
  if (!isError) return null;
  const fields = Object.keys(state.fieldErrors ?? {}).filter((k) => state.fieldErrors?.[k]);
  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="alert"
      className="flex gap-3 rounded-lg border border-red-700/30 bg-red-50 p-4 text-sm text-red-800 outline-none"
    >
      <AlertCircle aria-hidden className="mt-0.5 size-5 shrink-0" />
      <div>
        <p className="font-semibold">{state.message}</p>
        {fields.length > 0 && (
          <ul className="mt-1 list-disc pl-5">
            {fields.map((k) => (
              <li key={k}>
                <a href={`#${k}`} className="underline">
                  {state.fieldErrors?.[k]}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
