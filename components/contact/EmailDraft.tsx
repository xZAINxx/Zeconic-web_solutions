import { ArrowLeft, ArrowUpRight, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ContactPayload } from "@/lib/contactEmail";

export default function EmailDraft({
  details,
  service,
  onEdit,
}: {
  details: ContactPayload;
  service: string;
  onEdit: () => void;
}) {
  const field = useRef<HTMLTextAreaElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus();
  }, []);
  const [notice, setNotice] = useState("");
  const text = [
    `Web Solutions inquiry · ${service}`,
    "",
    details.message.trim(),
    "",
    details.name.trim(),
    details.email.trim(),
  ].join("\n");
  const subject = encodeURIComponent(`Web Solutions inquiry · ${service}`);
  const address = `mailto:info@zeconic.com?subject=${subject}`;
  const draft = `${address}&body=${encodeURIComponent(text.replaceAll("\n", "\r\n"))}`;
  // Long mailto links can be silently truncated by the OS or mail client.
  const long = draft.length > 1800;

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setNotice("Copied. Paste the details into your email.");
    } catch {
      field.current?.focus();
      field.current?.select();
      setNotice(
        "Your browser blocked copying. Copy the selected text manually.",
      );
    }
  }

  return (
    <section className="email-draft" aria-labelledby="draft-heading">
      <button type="button" onClick={onEdit}>
        <ArrowLeft size={17} aria-hidden /> Edit details
      </button>
      <h2 id="draft-heading" tabIndex={-1} ref={heading}>
        Your email draft
      </h2>
      <p>
        {long
          ? "Copy your details first, then paste them into a new email to info@zeconic.com."
          : "Open your email app to review and send this message to info@zeconic.com. You can also copy it into webmail."}
      </p>
      <textarea
        ref={field}
        readOnly
        aria-label="Email draft"
        rows={7}
        value={text}
      />
      <div className="form-actions">
        <a
          className="studio-button button-primary button-lg"
          href={long ? address : draft}
        >
          Open email app <ArrowUpRight size={18} aria-hidden />
        </a>
        <button type="button" onClick={copy}>
          <Copy size={16} aria-hidden /> Copy details
        </button>
      </div>
      <p role="status">{notice}</p>
    </section>
  );
}
