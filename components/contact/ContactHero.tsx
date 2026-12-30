import { Mail, Phone } from "lucide-react";
import { ContactChat } from "@/components/chat/Chatbase";

export default function ContactHero({ call = false }: { call?: boolean }) {
  return (
    <div className="contact-intro">
      <h1 className="content-title">
        {call ? "Request a call." : "Start a project."}
      </h1>
      <p>
        {call
          ? "Suggest a good time for a free 30-minute call. We’ll email you to confirm the time."
          : "Tell us about your business and what your customers need to do online. We’ll reply by email to arrange a free 30-minute call."}
      </p>
      <div>
        <a href="mailto:info@zeconic.com">
          <Mail size={19} aria-hidden />
          info@zeconic.com
        </a>
        <a href="tel:+13475258073">
          <Phone size={18} aria-hidden />
          +1 (347) 525-8073
        </a>
        <ContactChat />
      </div>
    </div>
  );
}
