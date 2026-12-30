"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { useState } from "react";

const inputClass =
  "w-full rounded-md border border-[var(--border-control)] bg-surface px-4 py-3 text-base text-textPrimary placeholder:text-textTertiary focus:border-primary";

function SuccessState({ onReset }: { onReset: () => void }) {
  return (
    <div
      role="status"
      tabIndex={-1}
      ref={(element) => element?.focus()}
      className="border-t border-primary py-8"
    >
      <h2 className="text-3xl font-semibold tracking-tight">Message sent</h2>
      <p className="my-4 text-textSecondary">
        We’ll reply to the email address you provided within one business day.
      </p>
      <Button type="button" variant="secondary" onClick={onReset}>
        Send another message <ArrowRight aria-hidden size={17} />
      </Button>
    </div>
  );
}

type Props = { initialType: string; initialMessage: string };

export default function ContactForm({ initialType, initialMessage }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [reset, setReset] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      projectType: String(data.get("projectType") ?? ""),
      message: String(data.get("message") ?? ""),
    };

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
        setErrorMsg(json.error || "Something went wrong sending your message.");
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
    <section className="relative border-t border-border py-14">
      <SectionWrapper className="!py-0">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Form */}
          <div className="lg:col-span-7">
            <noscript>
              <p className="mt-5 text-textSecondary">
                To send your inquiry without JavaScript, email{" "}
                <a
                  className="text-primary underline"
                  href="mailto:info@zeconic.com"
                >
                  info@zeconic.com
                </a>
                .
              </p>
            </noscript>
            <div>
              {status === "sent" ? (
                <SuccessState
                  onReset={() => {
                    setReset(true);
                    setStatus("idle");
                  }}
                />
              ) : (
                <form
                  method="post"
                  onSubmit={handleSubmit}
                  aria-busy={status === "sending"}
                >
                  <fieldset
                    disabled={status === "sending"}
                    className="flex min-w-0 flex-col gap-5"
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="contact-name"
                          className="text-sm font-medium"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          autoFocus={reset}
                          name="name"
                          autoComplete="name"
                          maxLength={200}
                          pattern=".*\S.*"
                          type="text"
                          placeholder="Your name"
                          required
                          className={inputClass}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="contact-email"
                          className="text-sm font-medium"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          pattern="[^@\s]+@[^@\s]+\.[^@\s]+"
                          name="email"
                          autoComplete="email"
                          maxLength={254}
                          type="email"
                          placeholder="you@company.com"
                          required
                          className={inputClass}
                        />
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="contact-type"
                        className="text-sm font-medium"
                      >
                        Project type
                      </label>
                      <select
                        id="contact-type"
                        name="projectType"
                        required
                        defaultValue={reset ? "" : initialType}
                        className={inputClass}
                      >
                        <option value="" disabled>
                          Select a service…
                        </option>
                        <option value="website">Website</option>
                        <option value="ai-chatbot">AI Chatbot</option>
                        <option value="social-media">Social Media Setup</option>
                        <option value="unsure">Not sure yet</option>
                      </select>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="contact-message"
                        className="text-sm font-medium"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        defaultValue={reset ? "" : initialMessage}
                        minLength={5}
                        aria-describedby="message-help"
                        maxLength={5000}
                        placeholder="What would you like to build or change?"
                        required
                        rows={5}
                        className={`${inputClass} min-h-[140px] resize-y`}
                      />
                      <p
                        className="text-sm text-textTertiary"
                        id="message-help"
                      >
                        Include your current URL or deadline if you have one.
                        Minimum 5 characters.
                      </p>
                    </div>
                    {status === "error" && errorMsg ? (
                      <div
                        role="alert"
                        className="rounded-md border border-error/40 bg-error/[0.06] px-4 py-3 text-sm text-error"
                      >
                        {errorMsg}{" "}
                        <a className="underline" href="mailto:info@zeconic.com">
                          Email info@zeconic.com
                        </a>
                      </div>
                    ) : null}
                    <Button
                      variant="primary"
                      size="lg"
                      type="submit"
                      disabled={status === "sending"}
                      className="w-full justify-center"
                    >
                      {status === "sending" ? (
                        "Sending…"
                      ) : (
                        <>
                          Send message <ArrowRight aria-hidden size={18} />
                        </>
                      )}
                    </Button>
                  </fieldset>
                </form>
              )}
            </div>
          </div>

          <aside className="lg:col-span-5">
            <h2 className="text-3xl font-semibold tracking-tight">
              What happens next
            </h2>
            <p className="my-5 max-w-md leading-relaxed text-textSecondary">
              We’ll review your message and arrange a free 30-minute call. After
              the call, we’ll send a proposal with the scope, timeline and
              price.
            </p>
            <div className="mt-8 flex flex-wrap gap-8 border-t border-border pt-6">
              <div>
                <p className="text-sm font-medium">Email</p>
                <a
                  href="mailto:info@zeconic.com"
                  className="mt-1 block text-base text-primary hover:text-textPrimary"
                >
                  info@zeconic.com
                </a>
              </div>
              <div>
                <p className="text-sm font-medium">Phone</p>
                <a
                  href="tel:+13475258073"
                  className="mt-1 block text-base text-primary hover:text-textPrimary"
                >
                  +1 (347) 525-8073
                </a>
              </div>
            </div>
          </aside>
        </div>
      </SectionWrapper>
    </section>
  );
}
