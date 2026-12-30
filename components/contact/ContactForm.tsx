"use client";

import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useState, useRef } from "react";
import type { ContactPayload } from "@/lib/contactEmail";
import EmailDraft from "./EmailDraft";

const types = [
  ["website", "Website"],
  ["ai-chatbot", "AI chatbot"],
  ["social-media", "Social media"],
  ["unsure", "Not sure yet"],
];
function SuccessState({ onReset }: { onReset: () => void }) {
  return (
    <div
      role="status"
      tabIndex={-1}
      ref={(element) => element?.focus()}
      className="message-sent"
    >
      <CheckCircle2 size={40} aria-hidden className="mb-5" />
      <h2 className="text-3xl font-semibold tracking-tight">Message sent</h2>
      <p className="my-4 text-textSecondary">
        We’ll reply to the email address you provided to discuss scope and
        timing.
      </p>
      <Button type="button" onClick={onReset}>
        Send another message <ArrowRight aria-hidden size={17} />
      </Button>
    </div>
  );
}

type Props = {
  canSend: boolean;
  initialType: string;
  initialMessage: string;
  hasPackage: boolean;
};

export default function ContactForm({
  canSend,
  initialType,
  initialMessage,
  hasPackage,
}: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [reset, setReset] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [draft, setDraft] = useState<ContactPayload | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const [message, setMessage] = useState(initialMessage);
  const edited = useRef(false);
  // A package applies to a website. Leave an edited note or a call request
  // untouched when someone decides to ask about a different service.
  function chooseType(value: string) {
    if (!reset && hasPackage && !edited.current) {
      setMessage(value === "website" ? initialMessage : "");
    }
  }
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      projectType: String(data.get("projectType") ?? ""),
      message: String(data.get("message") ?? ""),
    };

    const submitter = (e.nativeEvent as SubmitEvent).submitter;
    if (!canSend || submitter?.getAttribute("value") === "draft") {
      setDraft(payload);
      return;
    }
    setStatus("sending");
    setErrorMsg("");
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        setErrorMsg(
          typeof json.error === "string"
            ? json.error
            : "The message didn’t go through. Please try again.",
        );
        setStatus("error");
        return;
      }
      setStatus("sent");
      form.reset();
    } catch {
      setErrorMsg(
        controller.signal.aborted
          ? "We couldn’t confirm delivery. Please email us if you don’t hear back."
          : "Check your connection and try again.",
      );
      setStatus("error");
    } finally {
      clearTimeout(timeout);
    }
  };

  return (
    <div className="contact-sheet paper">
      <noscript>
        <p>
          Without JavaScript, please email your project details to{" "}
          <a className="underline" href="mailto:info@zeconic.com">
            info@zeconic.com
          </a>
          .
        </p>
      </noscript>
      {draft && (
        <EmailDraft
          details={draft}
          service={
            types.find(([value]) => value === draft.projectType)?.[1] ??
            "Project"
          }
          onEdit={() => {
            setDraft(null);
            requestAnimationFrame(() =>
              formRef.current
                ?.querySelector<HTMLButtonElement>(".form-actions button")
                ?.focus(),
            );
          }}
        />
      )}
      {status === "sent" ? (
        <SuccessState
          onReset={() => {
            setReset(true);
            edited.current = false;
            setMessage("");
            setStatus("idle");
          }}
        />
      ) : (
        <form
          ref={formRef}
          hidden={!!draft}
          method="post"
          onSubmit={handleSubmit}
          aria-busy={status === "sending"}
        >
          <fieldset disabled={status === "sending"}>
            <legend className="sr-only">Project inquiry</legend>
            <div className="contact-person">
              <label htmlFor="contact-name">
                Name
                <input
                  id="contact-name"
                  name="name"
                  autoFocus={reset}
                  autoComplete="name"
                  maxLength={200}
                  pattern=".*\S.*"
                  type="text"
                  placeholder="Your name"
                  required
                />
              </label>
              <label htmlFor="contact-email">
                Email
                <input
                  id="contact-email"
                  name="email"
                  autoComplete="email"
                  maxLength={254}
                  type="email"
                  pattern="[^@\s]+@[^@\s]+\.[^@\s]+"
                  placeholder="you@company.com"
                  required
                />
              </label>
            </div>
            <fieldset className="contact-options" id="contact-type">
              <legend>What do you need?</legend>
              <div>
                {types.map(([value, label]) => (
                  <label key={value}>
                    <input
                      type="radio"
                      name="projectType"
                      value={value}
                      defaultChecked={!reset && value === initialType}
                      onChange={() => chooseType(value)}
                      required
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label htmlFor="contact-message">
              Project details
              <textarea
                id="contact-message"
                name="message"
                value={message}
                onChange={(event) => {
                  const text = event.currentTarget;
                  edited.current = true;
                  setMessage(text.value);
                  text.setCustomValidity(
                    text.value.trim().length < 5
                      ? "Include at least five characters about your project."
                      : "",
                  );
                }}
                minLength={5}
                maxLength={5000}
                aria-describedby="message-help"
                placeholder="What should a visitor be able to do? Share a link or a deadline if you have one."
                required
                rows={5}
              />
            </label>
            <div id="message-help">
              <span>Minimum 5 characters</span>
              <span>{message.length.toLocaleString("en-US")} / 5,000</span>
            </div>
            <div className="form-actions">
              <Button type="submit" size="lg" disabled={status === "sending"}>
                {status === "sending" ? (
                  "Sending…"
                ) : (
                  <>
                    {canSend
                      ? status === "error"
                        ? "Try again"
                        : "Send message"
                      : "Prepare email"}{" "}
                    <ArrowUpRight aria-hidden size={18} />
                  </>
                )}
              </Button>
              <p>
                {canSend
                  ? "After the call, we’ll send a proposal with scope, timing and price."
                  : "Review your details, then send the message from your email app."}
              </p>
            </div>
            {status === "error" && errorMsg && (
              <div role="alert">
                {errorMsg}{" "}
                <button type="submit" value="draft" className="underline">
                  Prepare an email instead
                </button>
              </div>
            )}
          </fieldset>
        </form>
      )}
    </div>
  );
}
