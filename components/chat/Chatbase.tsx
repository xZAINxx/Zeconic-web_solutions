"use client";

import Script from "next/script";
import { useEffect } from "react";
import { MessageCircle } from "lucide-react";

const launcherId = "chatbase-bubble-button";

// Keep the provider's own dialog, keyboard shortcuts and conversation history.
// On the inquiry page its fixed launcher would cover the inputs on phones.
export function ContactChat() {
  if (!process.env.NEXT_PUBLIC_CHATBASE_BOT_ID?.trim()) return null;
  return (
    <button
      type="button"
      id="contact-chat"
      aria-haspopup="dialog"
      onClick={() => document.getElementById(launcherId)?.click()}
    >
      <MessageCircle size={19} aria-hidden />
      Chat with Zenix
    </button>
  );
}

const inlineLoader = (botId: string) => `
(function(){
  if (!window.chatbase || window.chatbase("getState") !== "initialized") {
    window.chatbase = (...args) => {
      if (!window.chatbase.q) { window.chatbase.q = []; }
      window.chatbase.q.push(args);
    };
    window.chatbase = new Proxy(window.chatbase, {
      get(target, prop) {
        if (prop === "q") return target.q;
        return (...args) => target(prop, ...args);
      },
    });
  }
  var onLoad = function() {
    var script = document.createElement("script");
    script.src = "https://www.chatbase.co/embed.min.js";
    script.id = ${JSON.stringify(botId)};
    script.domain = "www.chatbase.co";
    document.body.appendChild(script);
  };
  if (document.readyState === "complete") { onLoad(); }
  else { window.addEventListener("load", onLoad); }
})();
`;

export function Chatbase() {
  const botId = process.env.NEXT_PUBLIC_CHATBASE_BOT_ID?.trim();
  useEffect(() => {
    if (!botId) return;
    let launcher: HTMLElement | null = null;
    let wasOpen = false;
    function sync() {
      const open = launcher?.getAttribute("aria-expanded") === "true";
      launcher?.setAttribute(
        "aria-label",
        open ? "Close chat" : "Chat with Zenix",
      );
      if (wasOpen && !open) {
        document.getElementById("contact-chat")?.focus({ preventScroll: true });
      }
      wasOpen = open;
    }
    const state = new MutationObserver(sync);
    function connect() {
      const button = document.getElementById(launcherId);
      if (launcher === button) return;
      state.disconnect();
      launcher = button;
      if (button) {
        sync();
        state.observe(button, { attributeFilter: ["aria-expanded"] });
      }
    }
    const mounting = new MutationObserver(connect);
    mounting.observe(document.body, { childList: true });
    connect();
    return () => {
      mounting.disconnect();
      state.disconnect();
    };
  }, [botId]);
  if (!botId) return null;

  return (
    <Script
      id="chatbase-loader"
      strategy="lazyOnload"
      dangerouslySetInnerHTML={{ __html: inlineLoader(botId) }}
    />
  );
}
